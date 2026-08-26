'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Facebook, Instagram, Youtube, Moon } from 'lucide-react';
import { HillDivider } from '@/components/decor/Dividers';
import { Star } from '@/components/decor/Decor';

const COLS = [
  { title: 'Explore', links: ['Home', 'About', 'Learning', 'Activities'] },
  { title: 'Programs', links: ['Tiny Explorers', 'Little Discoverers', 'Curious Creators', 'Future Flyers'] },
  { title: 'Parents', links: ['School Timings', 'Meals', 'Transport', 'Safety'] },
  { title: 'Contact', links: ['Call Us', 'WhatsApp', 'Email', 'Visit Campus'] },
];

export function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="relative overflow-hidden bg-navy text-cream">
      {/* hill edge */}
      <div className="absolute inset-x-0 top-0 -translate-y-px">
        <HillDivider color="hsl(var(--leaf))" />
      </div>

      {/* decorative stars & moon */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[8%] top-[18%] h-16 w-16 opacity-30">
          <Moon className="h-full w-full" />
        </div>
        <div className="absolute left-[12%] top-[25%] h-6 w-6 text-soft-yellow/60">
          <Star delay={0} />
        </div>
        <div className="absolute left-[40%] top-[15%] h-4 w-4 text-soft-yellow/50">
          <Star delay={1} />
        </div>
        <div className="absolute right-[30%] top-[30%] h-5 w-5 text-white/40">
          <Star delay={0.5} />
        </div>
        {/* tiny house */}
        <svg viewBox="0 0 60 50" className="absolute bottom-16 left-[6%] h-12 w-14 opacity-40" aria-hidden>
          <rect x="10" y="20" width="40" height="28" rx="2" fill="#74C7EC" />
          <polygon points="6,20 30,4 54,20" fill="#FF746C" />
          <rect x="24" y="32" width="12" height="16" rx="1" fill="#FFF9ED" />
        </svg>
        {/* rainbow */}
        <svg viewBox="0 0 120 60" className="absolute bottom-20 right-[8%] h-10 w-24 opacity-30" fill="none" aria-hidden>
          <path d="M10 55 A50 50 0 0 1 110 55" stroke="#FF746C" strokeWidth="5" />
          <path d="M18 55 A42 42 0 0 1 102 55" stroke="#FFD966" strokeWidth="5" />
          <path d="M26 55 A34 34 0 0 1 94 55" stroke="#8FD694" strokeWidth="5" />
          <path d="M34 55 A26 26 0 0 1 86 55" stroke="#74C7EC" strokeWidth="5" />
        </svg>
      </div>

      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-6xl px-4 pt-32 pb-10 md:px-6"
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-coral text-white shadow-md">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-700 text-cream">
                Little<span className="text-coral">Sprout</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-cream/70">
              Growing Happy Hearts &amp; Curious Minds. A magical little world where children come to play, explore, imagine and grow.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-all hover:-translate-y-1 hover:bg-coral hover:text-white"
                  aria-label="Social link"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-display text-sm font-700 uppercase tracking-wide text-soft-yellow">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="font-body text-sm font-600 text-cream/70 transition-colors hover:text-cream">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 md:flex-row">
          <p className="font-body text-xs text-cream/50">
            © 2026 LittleSprout Preschool. Made with love for little learners.
          </p>
          <p className="font-body text-xs text-cream/50">
            Admissions Open 2026–27 · Give Your Little Explorer a Beautiful Beginning
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
