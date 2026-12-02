'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type SectionId } from '@/data/portfolio';

interface NavbarProps {
  activeSection: string;
  isScrolled: boolean;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({ activeSection, isScrolled, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          isScrolled
            ? 'glass-card shadow-[0_14px_40px_-16px_rgba(34,211,238,0.2)]'
            : 'border border-white/8 bg-[#080b14]/65 backdrop-blur-md'
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav('hero');
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 font-mono text-xs font-bold text-cyan-300 transition-transform duration-200 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold tracking-tight text-white">
              {PROFILE.shortName}
            </p>
            <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              AI &amp; Full-Stack
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/18 to-purple-500/18"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact');
            }}
            className="glow-border hidden rounded-xl bg-slate-900/90 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:text-white sm:inline-flex"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.id);
                    }}
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border border-cyan-400/35 bg-cyan-500/15 text-cyan-200'
                        : 'border border-white/5 bg-white/[0.02] text-slate-300 hover:bg-white/[0.06]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
