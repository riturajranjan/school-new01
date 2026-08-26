'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Palette, Puzzle, MessageCircle, PersonStanding, Heart, Leaf } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { cn } from '@/lib/utils';

const AREAS = [
  { icon: Palette, title: 'Creative Expression', desc: 'Art, imagination and self-expression.', color: 'bg-coral/15 text-coral', dot: 'bg-coral' },
  { icon: Puzzle, title: 'Thinking & Discovery', desc: 'Problem solving through activities.', color: 'bg-sky/15 text-sky', dot: 'bg-sky' },
  { icon: MessageCircle, title: 'Communication', desc: 'Stories, conversations and confidence.', color: 'bg-leaf/15 text-leaf', dot: 'bg-leaf' },
  { icon: PersonStanding, title: 'Movement & Play', desc: 'Healthy physical development.', color: 'bg-soft-yellow/30 text-[#B8860B]', dot: 'bg-soft-yellow' },
  { icon: Heart, title: 'Social & Emotional Growth', desc: 'Friendships, empathy and independence.', color: 'bg-lavender/25 text-[#7B68B5]', dot: 'bg-lavender' },
  { icon: Leaf, title: 'Exploring Nature', desc: 'Curiosity about the world.', color: 'bg-aqua/30 text-[#3FA89B]', dot: 'bg-aqua' },
];

export function Philosophy() {
  const reduce = useReducedMotion();
  return (
    <section id="learning" className="relative overflow-hidden bg-gradient-to-b from-cream to-sky/20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-14 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-700 leading-tight text-navy md:text-5xl">
              Little Hands.<br />
              Curious Minds.<br />
              <span className="text-gradient-warm">Big Discoveries.</span>
            </h2>
          </Reveal>
        </div>

        {/* curved path with cards */}
        <div className="relative">
          {/* animated dotted crayon path (desktop) */}
          <svg viewBox="0 0 1000 400" className="absolute left-0 top-0 hidden w-full md:block" fill="none" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M50 80 Q 200 20, 350 120 T 650 120 T 950 80"
              stroke="#FFD966"
              strokeWidth="4"
              strokeDasharray="2 12"
              strokeLinecap="round"
              initial={reduce ? undefined : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
            <motion.path
              d="M50 280 Q 250 220, 450 320 T 950 280"
              stroke="#A7E8DF"
              strokeWidth="4"
              strokeDasharray="2 12"
              strokeLinecap="round"
              initial={reduce ? undefined : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.3, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative grid gap-6 md:grid-cols-3">
            {AREAS.map((a, i) => (
              <motion.div
                key={a.title}
                initial={reduce ? undefined : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={reduce ? undefined : { y: -8, rotate: i % 2 ? 1.5 : -1.5 }}
                className={cn(
                  'group relative rounded-3xl bg-white p-6 shadow-md clay',
                  i % 2 === 0 ? 'md:mt-0' : 'md:mt-12',
                )}
              >
                <span className={cn('mb-4 flex h-14 w-14 items-center justify-center rounded-2xl', a.color)}>
                  <a.icon className="h-7 w-7" />
                </span>
                <h3 className="mb-2 font-display text-lg font-700 text-navy">{a.title}</h3>
                <p className="font-body text-sm leading-relaxed text-navy/70">{a.desc}</p>
                <span className={cn('absolute -top-2 -right-2 h-4 w-4 rounded-full', a.dot)} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
