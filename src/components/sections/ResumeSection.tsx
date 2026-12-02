'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Eye, EyeOff, FileText } from 'lucide-react';
import { PROFILE, RESUME_CONFIG } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae &"
          highlight="PDF preview."
          description="Download a copy, open the full document in a new browser tab, or toggle the embedded PDF viewer below."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-card glow-border rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/12 text-cyan-300">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {PROFILE.name} — Resume
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {PROFILE.title} • {PROFILE.university}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  Source path: {RESUME_CONFIG.filePath}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={RESUME_CONFIG.filePath}
                download={RESUME_CONFIG.fileName}
                className="glow-border inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:shadow-[0_0_24px_rgba(34,211,238,0.25)]"
              >
                <Download className="h-4 w-4 text-cyan-300" />
                <span>Download Resume</span>
              </a>

              <a
                href={RESUME_CONFIG.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
              >
                <ExternalLink className="h-4 w-4 text-cyan-400" />
                <span>Open in New Tab</span>
              </a>

              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                aria-expanded={showPreview}
                className="glass-card inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-purple-400/40 hover:text-purple-200"
              >
                {showPreview ? (
                  <>
                    <EyeOff className="h-4 w-4 text-purple-300" />
                    <span>Hide Preview</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4 text-purple-300" />
                    <span>Preview PDF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#050811]">
                  <iframe
                    title={`${PROFILE.name} Resume PDF Preview`}
                    src={`${RESUME_CONFIG.filePath}#view=FitH`}
                    className="h-[540px] w-full"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
