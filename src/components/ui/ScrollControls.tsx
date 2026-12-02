'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

interface ScrollControlsProps {
  scrollProgress: number;
  isScrolled: boolean;
}

export function ScrollControls({ scrollProgress, isScrolled }: ScrollControlsProps) {
  const circumference = 2 * Math.PI * 19;

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-slate-900/60"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <AnimatePresence>
        {isScrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="glass-card group fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-slate-200 transition-colors hover:text-cyan-300 sm:bottom-8 sm:right-8"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 44 44"
              aria-hidden="true"
            >
              <circle
                cx="22"
                cy="22"
                r="19"
                fill="none"
                stroke="rgba(148,163,184,0.16)"
                strokeWidth="2"
              />
              <circle
                cx="22"
                cy="22"
                r="19"
                fill="none"
                stroke="url(#scrollRingGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - scrollProgress)}
              />
              <defs>
                <linearGradient id="scrollRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
            <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
