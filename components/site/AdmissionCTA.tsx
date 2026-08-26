'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Plane, Phone, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { Cloud, Star } from '@/components/decor/Decor';

export function AdmissionCTA() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky/20 via-cream to-leaf/15 py-24 md:py-32">
      {/* floating clouds */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[10%] h-14 w-20 text-white/80 animate-float-slow md:h-20 md:w-32">
          <Cloud />
        </div>
        <div className="absolute right-[10%] top-[15%] h-12 w-18 text-white/70 animate-float-slower md:h-18 md:w-28">
          <Cloud delay={1} />
        </div>
        <div className="absolute left-[15%] bottom-[15%] h-8 w-8 text-soft-yellow">
          <Star delay={0.5} />
        </div>
        <div className="absolute right-[20%] bottom-[20%] h-6 w-6 text-coral">
          <Star delay={1} />
        </div>
      </div>

      {/* butterfly */}
      <motion.div
        className="absolute right-[12%] top-[30%] hidden md:block"
        animate={reduce ? undefined : { y: [0, -12, 0], x: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 40 32" className="h-10 w-12" aria-hidden>
          <ellipse cx="12" cy="10" rx="10" ry="8" fill="#FF746C" opacity="0.8" />
          <ellipse cx="28" cy="10" rx="10" ry="8" fill="#FF9D66" opacity="0.8" />
          <ellipse cx="12" cy="22" rx="8" ry="6" fill="#B9A7F7" opacity="0.8" />
          <ellipse cx="28" cy="22" rx="8" ry="6" fill="#A7E8DF" opacity="0.8" />
          <rect x="19" y="4" width="2" height="24" rx="1" fill="#263653" />
        </svg>
      </motion.div>

      {/* grassy hill illustration */}
      <div className="relative mx-auto max-w-2xl px-4 text-center">
        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-coral px-4 py-2 font-body text-sm font-700 text-white shadow-md">
            <Sparkles className="h-4 w-4" />
            Admissions Open 2026–27
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl font-700 leading-tight text-navy md:text-6xl">
            Ready for Their<br /><span className="text-gradient-warm">First Big Adventure?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md font-body text-base leading-relaxed text-navy/70 md:text-lg">
            Come visit our little world and discover a preschool designed around curiosity, confidence and joyful learning.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-coral px-7 py-3.5 font-body font-700 text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Plane className="h-4 w-4" />
              Book a School Visit
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-navy/15 bg-white/60 px-7 py-3.5 font-body font-700 text-navy backdrop-blur transition-all hover:border-navy/30 hover:bg-white"
            >
              <Phone className="h-4 w-4" />
              Talk to Admissions
            </a>
          </div>
        </Reveal>

        {/* tiny school on hill */}
        <div className="mx-auto mt-12 max-w-sm">
          <svg viewBox="0 0 300 120" className="w-full" aria-hidden>
            <ellipse cx="150" cy="115" rx="140" ry="30" fill="#8FD694" opacity="0.3" />
            <path d="M10 110 Q 150 50, 290 110 Z" fill="#8FD694" opacity="0.4" />
            <path d="M0 115 Q 150 60, 300 115 L300 120 L0 120 Z" fill="#8FD694" />
            {/* school */}
            <rect x="120" y="65" width="60" height="40" rx="4" fill="#FFF9ED" stroke="#263653" strokeWidth="2" />
            <polygon points="110,65 150,40 190,65" fill="#FF746C" stroke="#263653" strokeWidth="2" />
            <rect x="143" y="80" width="14" height="25" rx="2" fill="#FFD966" stroke="#263653" strokeWidth="1.5" />
            <rect x="127" y="73" width="10" height="10" rx="1" fill="#74C7EC" />
            <rect x="163" y="73" width="10" height="10" rx="1" fill="#74C7EC" />
            {/* flag */}
            <line x1="150" y1="40" x2="150" y2="25" stroke="#263653" strokeWidth="2" />
            <path d="M150 26 L165 30 L150 34 Z" fill="#FFD966" />
            {/* path */}
            <path d="M150 105 Q 145 110, 140 115" stroke="#FFF9ED" strokeWidth="4" strokeDasharray="3 4" fill="none" />
          </svg>
        </div>
      </div>
    </section>
  );
}
