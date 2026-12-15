import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const BEAM_PATHS = [
  'M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875',
  'M-345 -220C-345 -220 -277 185 187 312C651 439 719 844 719 844',
  'M-310 -251C-310 -251 -242 154 222 281C686 408 754 813 754 813',
  'M-275 -282C-275 -282 -207 123 257 250C721 377 789 782 789 782',
  'M-240 -313C-240 -313 -172 92 292 219C756 346 824 751 824 751',
  'M-205 -344C-205 -344 -137 61 327 188C791 315 859 720 859 720',
  'M-170 -375C-170 -375 -102 30 362 157C826 284 894 689 894 689',
  'M-135 -406C-135 -406 -67 -1 397 126C861 253 929 658 929 658',
  'M-100 -437C-100 -437 -32 -32 432 95C896 222 964 627 964 627',
  'M-65 -468C-65 -468 3 -63 467 64C931 191 999 596 999 596',
  'M-30 -499C-30 -499 38 -94 502 33C966 160 1034 565 1034 565',
  'M5 -530C5 -530 73 -125 537 2C1001 129 1069 534 1069 534',
];

/**
 * 21st.dev — Aceternity BackgroundBeams
 */
export const BackgroundBeams = React.memo(function BackgroundBeams({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 flex h-full w-full items-center justify-center overflow-hidden [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_80%)]',
        className,
      )}
    >
      <svg
        className="h-full w-full opacity-75"
        viewBox="0 0 696 316"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {BEAM_PATHS.map((d, index) => (
          <path
            key={`static-${index}`}
            d={d}
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="0.6"
          />
        ))}
        {BEAM_PATHS.map((d, index) => (
          <path
            key={`beam-${index}`}
            d={d}
            stroke={`url(#quantro-beam-grad-${index})`}
            strokeOpacity="0.6"
            strokeWidth="0.95"
          />
        ))}
        <defs>
          {BEAM_PATHS.map((_, index) => (
            <motion.linearGradient
              key={`grad-${index}`}
              id={`quantro-beam-grad-${index}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: '0%', x2: '0%', y1: '0%', y2: '0%' }}
              animate={{
                x1: ['0%', '100%'],
                x2: ['0%', '92%'],
                y1: ['0%', '100%'],
                y2: ['0%', `${88 + (index % 3) * 4}%`],
              }}
              transition={{
                duration: 7 + (index % 5) * 2.2,
                ease: 'easeInOut',
                repeat: Infinity,
                delay: index * 0.7,
              }}
            >
              <stop stopColor="#5b8cff" stopOpacity="0" />
              <stop stopColor="#5b8cff" />
              <stop offset="38%" stopColor="#8b7ff0" />
              <stop offset="80%" stopColor="#34d399" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
            </motion.linearGradient>
          ))}
        </defs>
      </svg>
    </div>
  );
});
