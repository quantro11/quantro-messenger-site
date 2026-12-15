import React from 'react';
import { cn } from '../../lib/utils';

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
  repeat?: number;
  durationSec?: number;
}

/**
 * 21st.dev — Magic UI Marquee
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  repeat = 3,
  durationSec = 36,
}: MarqueeProps) {
  return (
    <div
      style={{ '--duration': `${durationSec}s`, '--gap': '0.85rem' } as React.CSSProperties}
      className={cn(
        'group flex overflow-hidden p-2 [--gap:0.85rem] [gap:var(--gap)]',
        '[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]',
        className,
      )}
    >
      {Array.from({ length: repeat }).map((_, idx) => (
        <div
          key={idx}
          className={cn(
            'flex shrink-0 justify-around [gap:var(--gap)]',
            reverse ? 'animate-marquee-reverse' : 'animate-marquee',
            pauseOnHover && 'group-hover:[animation-play-state:paused]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
