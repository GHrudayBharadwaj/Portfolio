'use client';

import { motion } from 'framer-motion';
import { Award, Sparkles, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';

const ACHIEVEMENT_ICONS = {
  award: Award,
  sparkles: Sparkles,
  users: Users,
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Patents, hackathons &"
          highlight="community engagement."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.iconName];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glow-border flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/12 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-purple-400/30 bg-purple-500/12 px-2.5 py-1 font-mono text-[11px] text-purple-200">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                  {item.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
