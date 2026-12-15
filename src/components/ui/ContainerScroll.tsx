import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * 21st.dev — Aceternity ContainerScroll
 * Smoothly transitions a 3D perspective showcase chassis flat on scroll.
 */
export function ContainerScroll({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [36, 0]);

  return (
    <div
      ref={containerRef}
      className={cn('relative mx-auto w-full max-w-6xl [perspective:1200px]', className)}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          y: translateY,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
