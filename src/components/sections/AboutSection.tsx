'use client';

import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Cpu, Layers } from 'lucide-react';
import { ABOUT_FOCUS_AREAS, ABOUT_STATS, PROFILE } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

const FOCUS_ICONS = {
  layers: Layers,
  brain: BrainCircuit,
  cpu: Cpu,
  code: Code2,
};

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Final-year Computer Science Engineer at"
          highlight={PROFILE.university}
          description={`Pursuing a ${PROFILE.degree} with a specialization in ${PROFILE.specialization}. Focused on pairing strong software engineering fundamentals with practical AI, full-stack web architectures, and connected V2X embedded prototypes.`}
        />

        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ABOUT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-card glow-border rounded-2xl p-5 sm:p-6"
            >
              <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                <span className="gradient-text">{stat.value}</span>
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-100">{stat.label}</p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">{stat.helper}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ABOUT_FOCUS_AREAS.map((area, idx) => {
            const Icon = FOCUS_ICONS[area.iconName];
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="glass-card glow-border rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 to-purple-500/15 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                      {area.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
