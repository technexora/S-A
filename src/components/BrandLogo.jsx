import React from 'react';

export default function BrandLogo({ size = 'md' }) {
  return (
    <img
      src="/images/sa-synergy-logo.png"
      alt="S&A Synergy"
      width="1774"
      height="887"
      className={`w-auto rounded-lg bg-white object-contain ${size === 'sm' ? 'h-14 sm:h-16' : 'h-20'}`}
    />
  );
}

export function DivisionBadgeLogo({ slug }) {
  const configs = {
    sanergy: {
      initials: 'SA',
      bg: 'from-royal-700 to-cyan-500',
      tag: 'DIV 01',
    },
    marketing: {
      initials: 'SM',
      bg: 'from-navy-900 to-royal-600',
      tag: 'DIV 02',
    },
    'third-company': {
      initials: 'S3',
      bg: 'from-slate-700 to-royal-500',
      tag: 'DIV 03',
    },
  };

  const cfg = configs[slug] || configs.sanergy;

  return (
    <div
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cfg.bg} font-display text-sm font-bold text-white shadow-sm ring-1 ring-white/25`}
    >
      {cfg.initials}
    </div>
  );
}
