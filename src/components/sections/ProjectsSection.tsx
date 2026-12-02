'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectIllustration } from '@/components/projects/ProjectIllustration';

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-card glow-border group flex h-full flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        {project.duration ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
            <Clock className="h-3 w-3 text-cyan-400" />
            {project.duration}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-[11px] text-purple-200">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]" />
            {project.status}
          </span>
        )}

        {project.status && project.duration && (
          <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-[11px] text-purple-200">
            {project.status}
          </span>
        )}
      </div>

      <div className="mb-5 h-40 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#060913] p-2 transition-colors duration-300 group-hover:border-cyan-400/35">
        <ProjectIllustration kind={project.illustration} hovered={hovered} />
      </div>

      <h3 className="font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-200">
        {project.title}
      </h3>

      {project.achievement && (
        <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200">
          <Award className="h-4 w-4 shrink-0 text-cyan-300" />
          <span>{project.achievement}</span>
        </div>
      )}

      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        {project.description}
      </p>

      <div className="mt-5">
        <p className="mb-2.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
          {project.highlightsTitle}
        </p>
        <ul className="space-y-1.5">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300/90">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-slate-950/65 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors group-hover:border-cyan-400/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Engineering systems across"
          highlight="AI, V2X & full-stack web."
          description="Practical software and intelligent hardware integrations built from university research prototypes to full-stack platforms."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
