'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function WaveDivider({
  className,
  color = 'hsl(var(--cream))',
  flip = false,
}: {
  className?: string;
  color?: string;
  flip?: boolean;
}) {
  return (
    <div className={cn('pointer-events-none w-full overflow-hidden leading-[0]', className)} style={{ transform: flip ? 'rotate(180deg)' : undefined }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-[60px] w-full md:h-[100px]">
        <path
          fill={color}
          d="M0,64 C180,120 360,8 540,32 C720,56 900,112 1080,96 C1260,80 1380,40 1440,24 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}

export function HillDivider({ className, color = 'hsl(var(--leaf))' }: { className?: string; color?: string }) {
  return (
    <div className={cn('pointer-events-none w-full overflow-hidden leading-[0]', className)}>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="h-[80px] w-full md:h-[140px]">
        <path
          fill={color}
          d="M0,80 C240,160 480,0 720,40 C960,80 1200,160 1440,64 L1440,160 L0,160 Z"
        />
      </svg>
    </div>
  );
}

export function ToyBus({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn('absolute', className)}
      animate={reduce ? undefined : { x: ['-10vw', '110vw'] }}
      transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      aria-hidden
    >
      <svg viewBox="0 0 80 44" className="w-16 md:w-20">
        <rect x="4" y="10" width="60" height="26" rx="6" fill="#FFD966" />
        <rect x="14" y="6" width="42" height="14" rx="5" fill="#FF9D66" />
        <circle cx="20" cy="38" r="6" fill="#263653" />
        <circle cx="20" cy="38" r="2.5" fill="#A7E8DF" />
        <circle cx="52" cy="38" r="6" fill="#263653" />
        <circle cx="52" cy="38" r="2.5" fill="#A7E8DF" />
        <rect x="20" y="14" width="8" height="8" rx="2" fill="#FFF9ED" />
        <rect x="34" y="14" width="8" height="8" rx="2" fill="#FFF9ED" />
        <rect x="48" y="14" width="8" height="8" rx="2" fill="#FFF9ED" />
      </svg>
    </motion.div>
  );
}
