import React from 'react';

/**
 * Clean geometric SVG corporate emblem for S&A Synergy Group and its three divisions.
 */
export default function BrandLogo({ variant = 'group', dark = false, size = 'md' }) {
  const sizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const accentMap = {
    group: { primary: '#1D4ED8', secondary: '#06B6D4', label: 'S&A' },
    sanergy: { primary: '#1D4ED8', secondary: '#06B6D4', label: 'S1' },
    marketing: { primary: '#0A1628', secondary: '#2563EB', label: 'S2' },
    'third-company': { primary: '#334155', secondary: '#22D3EE', label: 'S3' },
  };

  const theme = accentMap[variant] || accentMap.group;

  return (
    <div className="inline-flex min-w-0 items-center gap-2 select-none sm:gap-3">
      <div
        className={`${sizes[size] || sizes.md} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 via-royal-700 to-royal-500 shadow-sm ring-1 ring-white/20`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M8 14L20 7L32 14V26L20 33L8 26V14Z"
            stroke="white"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M20 7V20M20 20L32 14M20 20L8 14M20 20V33"
            stroke={theme.secondary}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block whitespace-nowrap font-display text-[14px] font-bold tracking-tight sm:text-base ${
            dark ? 'text-white' : 'text-navy-900'
          }`}
        >
          S&amp;A <span className={dark ? 'text-cyan-400' : 'text-royal-600'}>Synergy</span>
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
            dark ? 'text-silver-300' : 'text-silver-500'
          }`}
        >
          Corporate Group
        </span>
      </div>
    </div>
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
