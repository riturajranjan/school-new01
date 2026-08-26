'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Shield, Heart, ToyBrick, Palette, Baby, Sprout } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { cn } from '@/lib/utils';

const FEATURES = [
  { icon: Shield, title: 'Safe & Secure Campus', desc: 'CCTV, secure entry and child-proofed spaces.', span: 'md:col-span-2', tone: 'bg-sky/15', accent: 'text-sky' },
  { icon: Heart, title: 'Loving Educators', desc: 'Warm, trained teachers.', tone: 'bg-coral/15', accent: 'text-coral' },
  { icon: ToyBrick, title: 'Child-Friendly Spaces', desc: 'Designed for little hands and big imaginations.', tone: 'bg-soft-yellow/25', accent: 'text-[#B8860B]' },
  { icon: Palette, title: 'Activity-Based Learning', desc: 'Play is the work of childhood — and we take it seriously.', span: 'md:col-span-2', tone: 'bg-leaf/15', accent: 'text-leaf' },
  { icon: Baby, title: 'Individual Attention', desc: 'Small groups, big care.', tone: 'bg-lavender/20', accent: 'text-[#7B68B5]' },
  { icon: Sprout, title: 'Holistic Development', desc: 'Mind, body and heart — growing together.', span: 'md:col-span-2', tone: 'bg-aqua/25', accent: 'text-[#3FA89B]' },
];

export function WhyParentsLoveUs() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-lavender/15 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Everything Your Little One<br />Needs to <span className="text-gradient-warm">Bloom</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={reduce ? undefined : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={reduce ? undefined : { y: -6 }}
              className={cn(
                'group relative flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-md clay md:p-7',
                f.span,
              )}
            >
              <span className={cn('flex h-14 w-14 items-center justify-center rounded-2xl', f.tone)}>
                <f.icon className={cn('h-7 w-7', f.accent)} />
              </span>
              <h3 className="font-display text-xl font-700 text-navy">{f.title}</h3>
              <p className="font-body text-sm leading-relaxed text-navy/70">{f.desc}</p>
              <span className={cn('mt-auto h-1 w-12 rounded-full', f.tone)} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
