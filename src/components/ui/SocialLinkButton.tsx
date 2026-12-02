'use client';

import { useState } from 'react';
import { Github, Linkedin } from 'lucide-react';

interface SocialLinkButtonProps {
  platform: 'linkedin' | 'github';
  url: string;
  showLabel?: boolean;
  className?: string;
}

export function SocialLinkButton({
  platform,
  url,
  showLabel = false,
  className = '',
}: SocialLinkButtonProps) {
  const [hintOpen, setHintOpen] = useState(false);
  const label = platform === 'linkedin' ? 'LinkedIn' : 'GitHub';
  const Icon = platform === 'linkedin' ? Linkedin : Github;
  const hasUrl = Boolean(url);

  if (hasUrl) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} Profile`}
        className={`glass-card glow-border inline-flex items-center justify-center gap-2 rounded-xl text-slate-300 transition-all hover:text-cyan-300 ${
          showLabel ? 'px-4 py-2.5 text-xs font-medium' : 'h-10 w-10'
        } ${className}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {showLabel && <span>{label}</span>}
      </a>
    );
  }

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => {
          setHintOpen(true);
          window.setTimeout(() => setHintOpen(false), 2600);
        }}
        title={`${label} URL not yet configured`}
        aria-label={`${label} profile URL not yet configured`}
        className={`glass-card inline-flex items-center justify-center gap-2 rounded-xl text-slate-400 transition-colors hover:border-cyan-400/30 hover:text-slate-200 ${
          showLabel ? 'px-4 py-2.5 text-xs font-medium' : 'h-10 w-10'
        } ${className}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {showLabel && <span>{label}</span>}
      </button>

      {hintOpen && (
        <span
          role="status"
          className="glass-card absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[10px] text-cyan-200 shadow-lg"
        >
          Set NEXT_PUBLIC_{platform.toUpperCase()}_URL to activate
        </span>
      )}
    </div>
  );
}
