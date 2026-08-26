'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Apple, Bus, Shield, Phone, Backpack } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { cn } from '@/lib/utils';

const INFO = [
  { icon: Clock, title: 'School Timings', value: 'Mon–Fri · 8:30am – 1:30pm', tone: 'bg-sky/15', accent: 'text-sky' },
  { icon: Apple, title: 'Healthy Meals', value: 'Nutritious snacks & lunch', tone: 'bg-leaf/15', accent: 'text-leaf' },
  { icon: Bus, title: 'Transport', value: 'Safe door-to-door pickup', tone: 'bg-soft-yellow/25', accent: 'text-[#B8860B]' },
  { icon: Shield, title: 'Safety', value: 'CCTV & secure entry', tone: 'bg-coral/15', accent: 'text-coral' },
  { icon: Phone, title: 'Parent Support', value: 'Daily updates & open door', tone: 'bg-lavender/20', accent: 'text-[#7B68B5]' },
  { icon: Backpack, title: 'What to Bring', value: 'Spare clothes & a smile', tone: 'bg-aqua/25', accent: 'text-[#3FA89B]' },
];

export function ParentInfo() {
  const reduce = useReducedMotion();
  return (
    <section id="parents" className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <p className="mb-2 font-body text-sm font-700 uppercase tracking-wide text-coral">For Parents</p>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Everything You Need to <span className="text-gradient-cool">Know</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {INFO.map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md clay"
            >
              <span className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl', item.tone)}>
                <item.icon className={cn('h-6 w-6', item.accent)} />
              </span>
              <div>
                <h3 className="font-display text-base font-700 text-navy">{item.title}</h3>
                <p className="font-body text-sm font-600 text-navy/60">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
