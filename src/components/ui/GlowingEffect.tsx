import React, { memo, useCallback, useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

interface GlowingEffectProps {
  spread?: number;
  proximity?: number;
  inactiveZone?: number;
  borderWidth?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * 21st.dev — Aceternity / Cursor-inspired GlowingEffect
 * Dynamically illuminates card borders along the real-time pointer angle.
 */
export const GlowingEffect = memo(function GlowingEffect({
  spread = 42,
  proximity = 72,
  inactiveZone = 0.08,
  borderWidth = 1.5,
  disabled = false,
  className,
}: GlowingEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const updateAngle = useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width * 0.5;
      const centerY = rect.top + rect.height * 0.5;
      const dist = Math.hypot(clientX - centerX, clientY - centerY);
      const inactiveR = 0.5 * Math.min(rect.width, rect.height) * inactiveZone;

      if (dist < inactiveR) {
        el.style.setProperty('--active', '0');
        return;
      }

      const isNear =
        clientX > rect.left - proximity &&
        clientX < rect.right + proximity &&
        clientY > rect.top - proximity &&
        clientY < rect.bottom + proximity;

      el.style.setProperty('--active', isNear ? '1' : '0');
      if (!isNear) return;

      const angle = (180 * Math.atan2(clientY - centerY, clientX - centerX)) / Math.PI + 90;
      el.style.setProperty('--start', `${angle}`);
    },
    [inactiveZone, proximity],
  );

  useEffect(() => {
    if (disabled) return;
    const onMove = (e: PointerEvent) => {
      lastPos.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => updateAngle(e.clientX, e.clientY));
    };
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() =>
        updateAngle(lastPos.current.x, lastPos.current.y),
      );
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [disabled, updateAngle]);

  if (disabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={
        {
          '--spread': spread,
          '--start': '0',
          '--active': '0',
          '--glow-bw': `${borderWidth}px`,
          '--gradient':
            'radial-gradient(circle, #5b8cff 12%, transparent 24%), radial-gradient(circle at 40% 40%, #34d399 8%, transparent 20%), repeating-conic-gradient(from 236.84deg at 50% 50%, #5b8cff 0%, #8b7ff0 25%, #34d399 50%, #749eff 75%, #5b8cff 100%)',
        } as React.CSSProperties
      }
      className={cn(
        'pointer-events-none absolute -inset-[1px] rounded-[inherit] transition-opacity duration-300',
        className,
      )}
    >
      <div
        className={cn(
          'h-full w-full rounded-[inherit]',
          'after:absolute after:inset-[calc(-1*var(--glow-bw))] after:rounded-[inherit] after:content-[""]',
          'after:[border:var(--glow-bw)_solid_transparent]',
          'after:[background:var(--gradient)] after:[background-attachment:fixed]',
          'after:opacity-[var(--active)] after:transition-opacity after:duration-300',
          'after:[mask-clip:padding-box,border-box] after:[mask-composite:intersect]',
          'after:[mask-image:linear-gradient(#0000,#0000),conic-gradient(from_calc((var(--start)-var(--spread))*1deg),#00000000_0deg,#fff,#00000000_calc(var(--spread)*2deg))]',
        )}
      />
    </div>
  );
});
