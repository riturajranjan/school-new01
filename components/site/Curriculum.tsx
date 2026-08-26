'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Rocket, Blocks, Brush, TestTube, Eye, Lightbulb, Users, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { cn } from '@/lib/utils';

const FEATURES = [
  { icon: Rocket, title: 'Learning Through Play', tone: 'bg-coral/12', accent: 'text-coral', shape: 'rounded-[2rem]' },
  { icon: Blocks, title: 'Activity-Based Learning', tone: 'bg-sky/15', accent: 'text-sky', shape: 'rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl' },
  { icon: Brush, title: 'Creative Exploration', tone: 'bg-soft-yellow/25', accent: 'text-[#B8860B]', shape: 'rounded-[2.5rem] rounded-bl-[1rem]' },
  { icon: TestTube, title: 'Experiential Learning', tone: 'bg-leaf/15', accent: 'text-leaf', shape: 'rounded-3xl' },
  { icon: Eye, title: 'Individual Attention', tone: 'bg-lavender/20', accent: 'text-[#7B68B5]', shape: 'rounded-[2rem] rounded-tr-[3rem]' },
  { icon: Lightbulb, title: 'Multiple Intelligence', tone: 'bg-aqua/25', accent: 'text-[#3FA89B]', shape: 'rounded-tl-[1rem] rounded-br-[1rem] rounded-tr-[2.5rem] rounded-bl-[2.5rem]' },
  { icon: Users, title: 'Social & Emotional Development', tone: 'bg-peach/20', accent: 'text-[#D97706]', shape: 'rounded-3xl' },
  { icon: Sparkles, title: 'Developmentally Appropriate', tone: 'bg-coral/10', accent: 'text-coral', shape: 'rounded-[2rem] rounded-bl-[3rem]' },
];

export function Curriculum() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <p className="mb-2 font-body text-sm font-700 uppercase tracking-wide text-coral">Our Approach</p>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              A Curriculum That <span className="text-gradient-cool">Grows With Them</span>
            </h2>
          </Reveal>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              whileHover={reduce ? undefined : { y: -8, rotate: i % 2 ? 2 : -2 }}
              className={cn(
                'group relative flex min-w-[220px] flex-col gap-3 bg-white p-6 shadow-md clay md:min-w-0',
                f.shape,
              )}
            >
              <span className={cn('flex h-12 w-12 items-center justify-center rounded-2xl', f.tone)}>
                <f.icon className={cn('h-6 w-6', f.accent)} />
              </span>
              <h3 className="font-display text-base font-700 leading-snug text-navy">{f.title}</h3>
              <span className={cn('h-1 w-8 rounded-full', f.tone)} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
