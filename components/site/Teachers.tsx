'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Palette, Music, BookOpen, Heart } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { IMAGES } from '@/lib/images';
import { cn } from '@/lib/utils';

const TEACHERS = [
  { name: 'Ms. Anjali', role: 'Lead Educator', subject: Palette, quote: 'Every child is an artist waiting to bloom.', tone: 'text-coral', img: IMAGES.teachers[0] },
  { name: 'Ms. Kavya', role: 'Music & Movement', subject: Music, quote: 'Where there is music, there is joy.', tone: 'text-sky', img: IMAGES.teachers[1] },
  { name: 'Ms. Neha', role: 'Storyteller', subject: BookOpen, quote: 'Stories open doors to new worlds.', tone: 'text-leaf', img: IMAGES.teachers[2] },
  { name: 'Ms. Riya', role: 'Care & Nurture', subject: Heart, quote: 'Love is the best lesson of all.', tone: 'text-[#7B68B5]', img: IMAGES.teachers[3] },
];

export function Teachers() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lavender/15 to-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Caring Hearts Behind<br />Every <span className="text-gradient-warm">Little Smile</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {TEACHERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              whileHover={reduce ? undefined : { y: -8 }}
              className="group relative rounded-[2rem] bg-white p-4 shadow-md clay"
            >
              <div className="relative mb-4 overflow-hidden rounded-[1.5rem]">
                <img
                  src={t.img}
                  alt={t.name}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <motion.span
                  initial={reduce ? undefined : { scale: 0, rotate: -20 }}
                  whileHover={reduce ? undefined : { scale: 1, rotate: 0 }}
                  className={cn('absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg', t.tone)}
                >
                  <t.subject className="h-5 w-5" />
                </motion.span>
              </div>
              <h3 className="font-display text-lg font-700 text-navy">{t.name}</h3>
              <p className={cn('mb-2 font-body text-xs font-700', t.tone)}>{t.role}</p>
              <p className="font-body text-xs italic leading-relaxed text-navy/60">&ldquo;{t.quote}&rdquo;</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
