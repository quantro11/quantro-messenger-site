import React, { type RefObject, useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export interface AnimatedBeamProps {
  className?: string;
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
}

/**
 * 21st.dev — Magic UI AnimatedBeam
 * Draws live glowing curved SVG paths connecting architectural DOM nodes.
 */
export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 3.8,
  delay = 0,
  pathColor = 'rgba(255,255,255,0.16)',
  pathWidth = 1.6,
  pathOpacity = 0.4,
  gradientStartColor = '#5b8cff',
  gradientStopColor = '#34d399',
}: AnimatedBeamProps) {
  const id = useId();
  const [pathD, setPathD] = useState('');
  const [svgDim, setSvgDim] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return;
      const cRect = containerRef.current.getBoundingClientRect();
      const aRect = fromRef.current.getBoundingClientRect();
      const bRect = toRef.current.getBoundingClientRect();

      setSvgDim({ width: cRect.width, height: cRect.height });

      const startX = aRect.left - cRect.left + aRect.width / 2;
      const startY = aRect.top - cRect.top + aRect.height / 2;
      const endX = bRect.left - cRect.left + bRect.width / 2;
      const endY = bRect.top - cRect.top + bRect.height / 2;
      const controlY = startY - curvature;

      setPathD(`M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`);
    };

    const observer = new ResizeObserver(updatePath);
    if (containerRef.current) observer.observe(containerRef.current);
    updatePath();
    window.addEventListener('resize', updatePath);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePath);
    };
  }, [containerRef, fromRef, toRef, curvature]);

  const gradCoords = reverse
    ? { x1: [svgDim.width * 1.1, -svgDim.width * 0.1], x2: [svgDim.width * 1.25, svgDim.width * 0.05] }
    : { x1: [-svgDim.width * 0.15, svgDim.width * 1.05], x2: [svgDim.width * 0.05, svgDim.width * 1.25] };

  return (
    <svg
      fill="none"
      width={svgDim.width}
      height={svgDim.height}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 transform-gpu stroke-2', className)}
      viewBox={`0 0 ${Math.max(svgDim.width, 1)} ${Math.max(svgDim.height, 1)}`}
    >
      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={0.55}
        strokeLinecap="round"
      />
      <path
        d={pathD}
        strokeWidth={pathWidth + 1.1}
        stroke={`url(#${id})`}
        strokeOpacity="1"
        strokeLinecap="round"
      />
      <defs>
        <motion.linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: 0, x2: 0, y1: 0, y2: 0 }}
          animate={{ x1: gradCoords.x1, x2: gradCoords.x2, y1: [0, 0], y2: [0, 0] }}
          transition={{
            delay,
            duration,
            ease: [0.16, 1, 0.3, 1],
            repeat: Infinity,
            repeatDelay: 0.35,
          }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="25%" stopColor={gradientStartColor} stopOpacity="0.95" />
          <stop offset="55%" stopColor={gradientStopColor} stopOpacity="1" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
