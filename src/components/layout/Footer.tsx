import { PROFILE } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060911]/80 py-8 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-400">
            {PROFILE.title} • {PROFILE.location}
          </p>
        </div>

        <p className="font-mono text-xs text-slate-400">
          Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion • ©{' '}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
