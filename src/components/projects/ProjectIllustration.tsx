'use client';

import { motion } from 'framer-motion';
import type { ProjectIllustrationKind } from '@/data/portfolio';

interface ProjectIllustrationProps {
  kind: ProjectIllustrationKind;
  hovered: boolean;
}

export function ProjectIllustration({ kind, hovered }: ProjectIllustrationProps) {
  if (kind === 'v2x') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" aria-hidden="true">
        <line x1="190" y1="12" x2="190" y2="148" stroke="rgba(148,163,184,0.18)" strokeWidth="26" />
        <line x1="28" y1="80" x2="352" y2="80" stroke="rgba(148,163,184,0.18)" strokeWidth="26" />
        <line x1="190" y1="12" x2="190" y2="148" stroke="rgba(34,211,238,0.28)" strokeDasharray="6 6" />
        <line x1="28" y1="80" x2="352" y2="80" stroke="rgba(168,85,247,0.28)" strokeDasharray="6 6" />

        <motion.circle
          cx="190"
          cy="80"
          r="26"
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.55"
          animate={hovered ? { scale: [1, 1.45, 1], opacity: [0.7, 0.1, 0.7] } : undefined}
          style={{ transformOrigin: '190px 80px' }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
        <circle cx="190" cy="80" r="14" fill="#0b1328" stroke="#22d3ee" strokeWidth="1.6" />
        <text
          x="190"
          y="83"
          textAnchor="middle"
          fill="#22d3ee"
          fontSize="7"
          fontFamily="var(--font-mono)"
        >
          V2X
        </text>

        <motion.rect
          x="64"
          y="71"
          width="32"
          height="18"
          rx="4"
          fill="#0f172a"
          stroke="#22d3ee"
          strokeWidth="1.5"
          animate={hovered ? { x: [64, 128, 64] } : { x: 64 }}
          transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
        />
        <motion.rect
          x="181"
          y="22"
          width="18"
          height="28"
          rx="4"
          fill="#0f172a"
          stroke="#a855f7"
          strokeWidth="1.5"
          animate={hovered ? { y: [22, 42, 22] } : { y: 22 }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
        />
        <rect
          x="284"
          y="71"
          width="32"
          height="18"
          rx="4"
          fill="#0f172a"
          stroke="#22d3ee"
          strokeWidth="1.5"
        />
        <text
          x="300"
          y="112"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="7.5"
          fontFamily="var(--font-mono)"
        >
          YOLO + ESP32
        </text>
      </svg>
    );
  }

  if (kind === 'medical') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" aria-hidden="true">
        <rect
          x="26"
          y="18"
          width="328"
          height="124"
          rx="12"
          fill="#090e1d"
          stroke="rgba(168,85,247,0.35)"
        />
        <rect x="42" y="34" width="96" height="40" rx="8" fill="rgba(168,85,247,0.12)" stroke="rgba(168,85,247,0.35)" />
        <rect x="42" y="84" width="96" height="40" rx="8" fill="rgba(34,211,238,0.08)" stroke="rgba(34,211,238,0.28)" />
        <text x="52" y="52" fill="#e9d5ff" fontSize="8" fontFamily="var(--font-mono)">
          PATIENTS
        </text>
        <text x="52" y="65" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono)">
          RECORDS API
        </text>
        <text x="52" y="102" fill="#cffafe" fontSize="8" fontFamily="var(--font-mono)">
          LAB REPORTS
        </text>
        <text x="52" y="115" fill="#94a3b8" fontSize="7" fontFamily="var(--font-mono)">
          MYSQL SYNC
        </text>

        <motion.path
          d="M 158 92 L 185 92 L 198 60 L 214 110 L 230 72 L 246 92 L 336 92"
          fill="none"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.85 }}
          animate={hovered ? { pathLength: [0.2, 1, 0.2] } : { pathLength: 1 }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
        />
        <text x="158" y="48" fill="#cbd5e1" fontSize="8.5" fontFamily="var(--font-mono)">
          ROLE-BASED CLINICAL PORTAL // SPRING BOOT
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 160" className="h-full w-full" aria-hidden="true">
      <rect
        x="26"
        y="18"
        width="328"
        height="124"
        rx="12"
        fill="#090e1d"
        stroke="rgba(34,211,238,0.35)"
      />
      {[
        { cx: 88, cy: 80, label: 'STUDENT' },
        { cx: 190, cy: 52, label: 'FASTAPI' },
        { cx: 190, cy: 108, label: 'JWT AUTH' },
        { cx: 294, cy: 80, label: 'LLM API' },
      ].map((node, idx) => (
        <g key={node.label}>
          <motion.rect
            x={node.cx - 38}
            y={node.cy - 15}
            width="76"
            height="30"
            rx="8"
            fill="#0d162c"
            stroke={idx === 3 ? '#a855f7' : '#22d3ee'}
            strokeWidth="1.4"
            animate={hovered ? { scale: [1, 1.04, 1] } : undefined}
            style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            transition={{ repeat: Infinity, duration: 1.8, delay: idx * 0.2 }}
          />
          <text
            x={node.cx}
            y={node.cy + 3}
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            {node.label}
          </text>
        </g>
      ))}
      <line x1="126" y1="74" x2="152" y2="58" stroke="#22d3ee" strokeOpacity="0.6" />
      <line x1="126" y1="86" x2="152" y2="102" stroke="#22d3ee" strokeOpacity="0.6" />
      <line x1="228" y1="58" x2="256" y2="74" stroke="#a855f7" strokeOpacity="0.65" />
      <line x1="228" y1="102" x2="256" y2="86" stroke="#a855f7" strokeOpacity="0.65" />
    </svg>
  );
}
