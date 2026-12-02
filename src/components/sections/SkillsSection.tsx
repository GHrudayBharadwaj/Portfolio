'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

const CATEGORY_ICONS: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  brain: BrainCircuit,
  cpu: Cpu,
  wrench: Wrench,
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>('all');

  const visibleCategories =
    activeId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeId);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Core stack across"
          highlight="software, AI & embedded systems."
          description="Grouped across programming languages, full-stack frameworks, databases, computer vision & LLMs, V2X hardware integration, and cloud tooling."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveId('all')}
            className={`relative rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
              activeId === 'all'
                ? 'border-cyan-400/50 bg-cyan-500/15 text-white'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-slate-100'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const isSelected = activeId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-cyan-400/50 bg-cyan-500/15 text-white shadow-[0_0_20px_rgba(34,211,238,0.18)]'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-cyan-300" />
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const isCyan = category.accent === 'cyan';

            return (
              <motion.article
                layout
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card glow-border group flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isCyan
                          ? 'border-cyan-400/30 bg-cyan-500/12 text-cyan-300'
                          : 'border-purple-400/30 bg-purple-500/12 text-purple-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[11px] text-slate-400">
                        {category.skills.length} Technologies
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-slate-400">
                  {category.subtitle}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors group-hover:border-cyan-400/30 group-hover:text-cyan-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
