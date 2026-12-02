'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, Cloud, Cpu, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified cloud & AI"
          highlight="credentials."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = cert.provider === 'aws' ? Cloud : Cpu;
            const isAws = cert.provider === 'aws';

            return (
              <motion.article
                key={cert.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glow-border flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                        isAws
                          ? 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300'
                          : 'border-purple-400/35 bg-purple-500/12 text-purple-300'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                      <BadgeCheck className="h-3.5 w-3.5 text-cyan-400" />
                      {cert.year}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="rounded-lg border border-white/10 bg-slate-950/70 px-3 py-1 font-mono text-xs text-cyan-200">
                    Certification Code: {cert.code}
                  </span>

                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition-colors hover:text-white"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500">
                      Credential link optional
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
