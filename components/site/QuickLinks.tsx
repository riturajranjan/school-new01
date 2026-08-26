'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Backpack, Palette, ToyBrick, Calendar, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const LINKS = [
  { icon: Backpack, label: 'Our Programs', href: '#programs', bg: 'bg-coral/15', fg: 'text-coral', ring: 'group-hover:bg-coral' },
  { icon: Palette, label: 'Daily Activities', href: '#activities', bg: 'bg-soft-yellow/25', fg: 'text-[#B8860B]', ring: 'group-hover:bg-soft-yellow' },
  { icon: ToyBrick, label: 'School Life', href: '#spaces', bg: 'bg-leaf/20', fg: 'text-leaf', ring: 'group-hover:bg-leaf' },
  { icon: Calendar, label: 'Book a Visit', href: '#contact', bg: 'bg-sky/25', fg: 'text-sky', ring: 'group-hover:bg-sky' },
];

export function QuickLinks() {
  const reduce = useReducedMotion();
  return (
    <section className="relative bg-soft-yellow py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="no-scrollbar -mt-24 flex gap-4 overflow-x-auto pb-4 md:mt-0 md:grid md:grid-cols-4 md:overflow-visible">
          {LINKS.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={reduce ? undefined : { y: -6 }}
              className={cn(
                'group relative flex min-w-[200px] flex-1 items-center gap-3 rounded-3xl bg-white p-5 shadow-md clay md:min-w-0',
              )}
            >
              <span className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl', l.bg)}>
                <l.icon className={cn('h-6 w-6', l.fg)} />
              </span>
              <span className="font-display text-base font-600 text-navy">{l.label}</span>
              <ArrowRight className={cn('ml-auto h-4 w-4 text-navy/40 transition-transform group-hover:translate-x-1 group-hover:text-navy')} />
              <span className={cn('absolute inset-x-4 -bottom-1 h-1 rounded-full bg-transparent transition-colors', l.ring)} />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
