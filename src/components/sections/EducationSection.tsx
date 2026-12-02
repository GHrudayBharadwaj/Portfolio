'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="timeline & foundation."
        />

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-2.5 top-3 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-500/70 to-transparent sm:left-4"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, idx) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300/75 bg-[#080b14] shadow-[0_0_12px_rgba(34,211,238,0.6)] sm:-left-[30px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                </span>

                <div className="glass-card glow-border rounded-3xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200">
                      <GraduationCap className="h-3.5 w-3.5 text-cyan-300" />
                      {item.period}
                    </span>

                    <span className="rounded-xl border border-purple-400/30 bg-purple-500/12 px-3 py-1 font-mono text-xs font-semibold text-purple-200">
                      {item.score}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {item.degree}
                  </p>
                  {item.specialization && (
                    <p className="mt-1 font-mono text-xs text-cyan-300/90">
                      {item.specialization}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
