'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/decor/Reveal';
import { cn } from '@/lib/utils';

const SCHEDULE = [
  { time: '8:30', label: 'Welcome & Free Play', emoji: '🌞', color: 'bg-soft-yellow/30' },
  { time: '9:15', label: 'Story Circle', emoji: '📚', color: 'bg-sky/20' },
  { time: '10:00', label: 'Creative Activity', emoji: '🎨', color: 'bg-coral/15' },
  { time: '10:45', label: 'Healthy Snack', emoji: '🍎', color: 'bg-leaf/20' },
  { time: '11:15', label: 'Discovery Time', emoji: '🧩', color: 'bg-lavender/20' },
  { time: '12:00', label: 'Outdoor Play', emoji: '🤸', color: 'bg-aqua/25' },
  { time: '12:45', label: 'Music & Movement', emoji: '🎵', color: 'bg-peach/20' },
  { time: '1:30', label: 'Happy Goodbye', emoji: '👋', color: 'bg-coral/15' },
];

export function DayAtPreschool() {
  const reduce = useReducedMotion();
  return (
    <section id="activities" className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-14 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              A Day Full of<br /><span className="text-gradient-warm">Little Adventures</span>
            </h2>
          </Reveal>
        </div>

        {/* curved timeline */}
        <div className="relative">
          <svg viewBox="0 0 1000 500" className="absolute left-0 top-0 hidden w-full md:block" fill="none" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M60 80 Q 300 20, 500 180 T 940 420"
              stroke="#FFD966"
              strokeWidth="4"
              strokeDasharray="3 10"
              strokeLinecap="round"
              initial={reduce ? undefined : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative grid gap-4 md:grid-cols-4">
            {SCHEDULE.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduce ? undefined : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                whileHover={reduce ? undefined : { y: -6 }}
                className={cn(
                  'group relative flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md clay md:flex-col md:items-start md:p-5',
                  i % 2 === 1 && 'md:mt-8',
                )}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-xl md:h-14 md:w-14 md:text-2xl">
                  {s.emoji}
                </span>
                <div>
                  <p className="font-display text-xs font-700 text-coral md:text-sm">{s.time}</p>
                  <p className="font-body text-sm font-600 text-navy md:text-base">{s.label}</p>
                </div>
                <span className={cn('absolute -top-1.5 -left-1.5 h-4 w-4 rounded-full ring-4 ring-white', s.color)} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
