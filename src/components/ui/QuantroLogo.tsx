import React from 'react';
import { cn } from '../../lib/utils';

export function QuantroLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={cn('h-9 w-9 shrink-0', className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="quantro-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a0b0e" />
          <stop offset="100%" stopColor="#18243d" />
        </linearGradient>
        <linearGradient id="quantro-logo-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#749eff" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="30" fill="url(#quantro-logo-bg)" />
      <rect
        x="1.5"
        y="1.5"
        width="125"
        height="125"
        rx="28.5"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="3"
      />
      <ellipse
        cx="64"
        cy="64"
        rx="46"
        ry="18"
        transform="rotate(-24 64 64)"
        fill="none"
        stroke="url(#quantro-logo-accent)"
        strokeOpacity="0.6"
        strokeWidth="5.5"
      />
      <circle cx="64" cy="64" r="27" fill="none" stroke="#f2f4f8" strokeWidth="10.5" />
      <path d="M77 77 L96 96" stroke="#5b8cff" strokeWidth="11" strokeLinecap="round" />
    </svg>
  );
}
