'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { PROFILE, RESUME_CONFIG, type SectionId } from '@/data/portfolio';
import { SocialLinkButton } from '@/components/ui/SocialLinkButton';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 14, y: -ny * 14 });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pb-16 pt-28 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="lg:col-span-7"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono text-[11px] font-medium tracking-wider text-cyan-200 uppercase">
              {PROFILE.title}
            </span>
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="font-display text-lg font-semibold tracking-tight text-cyan-300 sm:text-xl"
          >
            {PROFILE.name}
          </motion.p>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Building{' '}
            <span className="gradient-text">Intelligent Solutions</span>{' '}
            Through Code, AI &amp; Innovation.
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="glow-border group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-5 py-3 text-sm font-semibold text-white transition-all hover:shadow-[0_0_28px_rgba(34,211,238,0.28)]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 text-cyan-300 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={RESUME_CONFIG.filePath}
              download={RESUME_CONFIG.fileName}
              className="glass-card glow-border inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:text-cyan-200"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-purple-400/40 hover:text-purple-200"
            >
              <Mail className="h-4 w-4 text-purple-400" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6"
          >
            <div className="flex items-center gap-2.5">
              <SocialLinkButton platform="linkedin" url={PROFILE.linkedinUrl} />
              <SocialLinkButton platform="github" url={PROFILE.githubUrl} />
            </div>
            <div className="hidden h-5 w-px bg-white/10 sm:block" />
            <p className="font-mono text-xs text-slate-400">
              {PROFILE.university} • {PROFILE.location}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{ perspective: 1000 }}
          className="lg:col-span-5"
        >
          <motion.div
            animate={{ rotateY: tilt.x, rotateX: tilt.y }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className="glass-card glow-border relative overflow-hidden rounded-3xl p-6 sm:p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyan-500/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-14 h-44 w-44 rounded-full bg-purple-500/18 blur-3xl"
            />

            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                <span className="font-mono text-[11px] tracking-wider text-slate-300 uppercase">
                  Systems Profile
                </span>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-purple-300">
                B.TECH 2027
              </span>
            </div>

            <div className="relative mx-auto my-4 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              <svg viewBox="0 0 240 240" className="h-full w-full">
                <defs>
                  <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>

                <motion.circle
                  cx="120"
                  cy="120"
                  r="96"
                  fill="none"
                  stroke="rgba(148,163,184,0.16)"
                  strokeDasharray="4 6"
                  animate={{ rotate: 360 }}
                  style={{ transformOrigin: '120px 120px' }}
                  transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
                />

                <motion.ellipse
                  cx="120"
                  cy="120"
                  rx="82"
                  ry="36"
                  fill="none"
                  stroke="url(#heroOrbitGrad)"
                  strokeWidth="1.4"
                  strokeOpacity="0.65"
                  animate={{ rotate: 360 }}
                  style={{ transformOrigin: '120px 120px' }}
                  transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
                />

                <motion.ellipse
                  cx="120"
                  cy="120"
                  rx="36"
                  ry="82"
                  fill="none"
                  stroke="url(#heroOrbitGrad)"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                  animate={{ rotate: -360 }}
                  style={{ transformOrigin: '120px 120px' }}
                  transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
                />

                <circle
                  cx="120"
                  cy="120"
                  r="28"
                  fill="rgba(12, 19, 38, 0.9)"
                  stroke="#22d3ee"
                  strokeWidth="1.5"
                />
                <text
                  x="120"
                  y="124"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  AI+FS
                </text>
              </svg>

              <span className="glass-card absolute left-0 top-6 rounded-lg px-2.5 py-1 font-mono text-[10px] text-cyan-200">
                YOLO / LLM
              </span>
              <span className="glass-card absolute right-0 top-12 rounded-lg px-2.5 py-1 font-mono text-[10px] text-purple-200">
                Next.js / Spring
              </span>
              <span className="glass-card absolute bottom-6 left-4 rounded-lg px-2.5 py-1 font-mono text-[10px] text-teal-200">
                ESP32 / V2X
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4 text-left">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <p className="font-mono text-[10px] text-slate-400 uppercase">Specialization</p>
                <p className="mt-1 text-xs font-medium text-slate-100">
                  AI &amp; Autonomous Systems
                </p>
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <p className="font-mono text-[10px] text-slate-400 uppercase">Patent Pub.</p>
                <p className="mt-1 font-mono text-xs font-semibold text-cyan-300">
                  No. 21/2026
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
