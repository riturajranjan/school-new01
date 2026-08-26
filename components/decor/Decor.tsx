'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Cloud({ className, delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 120 60"
      className={cn('w-full h-full', className)}
      animate={reduce ? undefined : { y: [0, -10, 0], x: [0, 6, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay }}
      aria-hidden
    >
      <path
        d="M20 50c-8 0-14-6-14-14s6-14 14-14c1-8 8-14 17-14s15 5 18 12c2-1 5-2 8-2 9 0 16 7 16 16s-7 16-16 16H20z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

export function Star({ className, delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={cn('w-full h-full', className)}
      animate={reduce ? undefined : { rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
      aria-hidden
    >
      <path
        d="M12 2l2.6 6.3 6.8.5-5.2 4.5 1.7 6.6L12 16.9l-5.9 3.5 1.7-6.6L2.6 8.8l6.8-.5L12 2z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

export function Blob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M44.7,-67.5C57.3,-59.8,66.3,-46.2,70.8,-31.4C75.3,-16.6,75.3,-0.6,71.1,13.9C66.9,28.4,58.5,42.4,46.6,52.3C34.7,62.2,19.3,68,2.7,64.6C-13.9,61.2,-27.8,48.6,-39.7,37.3C-51.6,26,-61.5,16,-64.8,3.7C-68.1,-8.6,-64.8,-23.2,-56.6,-33.5C-48.4,-43.8,-35.3,-49.8,-22.6,-56.3C-9.9,-62.8,2.6,-69.8,16.8,-69.2C31,-68.6,32.1,-75.2,44.7,-67.5Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

export function WavyLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 12" className={className} fill="none" aria-hidden preserveAspectRatio="none">
      <motion.path
        d="M2 6 Q 25 0, 50 6 T 100 6 T 150 6 T 198 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function DoodleUnderline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 12" className={className} fill="none" aria-hidden preserveAspectRatio="none">
      <motion.path
        d="M4 8 C 30 2, 60 12, 100 7 S 170 2, 196 8"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function DoodleCircle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden preserveAspectRatio="none">
      <motion.path
        d="M60 6 C 95 6, 114 24, 114 40 C 114 62, 88 74, 60 74 C 32 74, 6 62, 6 40 C 6 24, 25 6, 60 6 Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="400"
        initial={{ strokeDashoffset: 400 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
    </svg>
  );
}
