import React from 'react';
import { cn } from '../../lib/utils';

export interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  shimmerDuration?: string;
  background?: string;
  borderRadius?: string;
}

/**
 * 21st.dev — Magic UI ShimmerButton
 */
export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  function ShimmerButton(
    {
      shimmerColor = '#8cb4ff',
      shimmerDuration = '2.8s',
      borderRadius = '9999px',
      background = 'linear-gradient(180deg, #1b2c52 0%, #10192d 100%)',
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        style={
          {
            '--shimmer-color': shimmerColor,
            '--radius': borderRadius,
            '--speed': shimmerDuration,
            '--cut': '1.5px',
            '--bg': background,
          } as React.CSSProperties
        }
        className={cn(
          'group relative z-0 inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap border border-white/15 px-6 py-3.5 text-sm font-semibold text-white',
          '[background:var(--bg)] [border-radius:var(--radius)]',
          'shadow-[0_12px_36px_-10px_rgba(91,140,255,0.55)] transition-all duration-300 ease-out hover:scale-[1.015] hover:border-[#749eff]/50 hover:shadow-[0_18px_46px_-8px_rgba(91,140,255,0.72)] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-60',
          className,
        )}
        {...props}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 overflow-visible [container-type:size]"
        >
          <div className="animate-shimmer-slide absolute inset-0 h-[100cqh] [aspect-ratio:1]">
            <div className="animate-spin-around absolute -inset-full w-auto [background:conic-gradient(from_calc(270deg-(90deg*0.5)),transparent_0,var(--shimmer-color)_90deg,transparent_90deg)]" />
          </div>
        </div>
        <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_-6px_14px_rgba(255,255,255,0.12)] transition-all duration-300 group-hover:shadow-[inset_0_-6px_18px_rgba(255,255,255,0.24)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[var(--cut)] -z-10 [background:var(--bg)] [border-radius:var(--radius)]"
        />
      </button>
    );
  },
);
