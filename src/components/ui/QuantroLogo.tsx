import React from 'react';
import { cn } from '../../lib/utils';

export function QuantroLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={cn('h-8 w-8 shrink-0', className)}
      aria-hidden="true"
    >
      <rect width="128" height="128" rx="28" fill="#111115" />
      <rect
        x="2"
        y="2"
        width="124"
        height="124"
        rx="26"
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="3"
      />
      <circle cx="64" cy="64" r="28" fill="none" stroke="#f4f4f5" strokeWidth="10" />
      <path d="M77 77 L97 97" stroke="#3b82f6" strokeWidth="11" strokeLinecap="round" />
    </svg>
  );
}
