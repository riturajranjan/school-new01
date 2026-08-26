'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { IMAGES } from '@/lib/images';
import { cn } from '@/lib/utils';

const TESTIMONIALS = [
  { name: 'Priya Sharma', child: 'Little Discoverers', text: 'My daughter runs to school every morning! The teachers are so warm and she has blossomed into a confident little girl.', rotate: '-rotate-2', tone: 'bg-soft-yellow/20' },
  { name: 'Rahul Verma', child: 'Curious Creators', text: 'The play-based approach is incredible. Aarav comes home with new stories, songs and questions every single day.', rotate: 'rotate-1', tone: 'bg-sky/20' },
  { name: 'Ananya Gupta', child: 'Tiny Explorers', text: 'As a first-time mom, I was nervous. But the love and care here made our transition so smooth. Best decision ever!', rotate: '-rotate-1', tone: 'bg-coral/15' },
  { name: 'Karan Mehta', child: 'Future Flyers', text: 'The teachers genuinely know my son — his quirks, his favorites, his fears. That personal touch means everything.', rotate: 'rotate-2', tone: 'bg-leaf/20' },
];

export function Testimonials() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Loved by Little Learners<br />& Their <span className="text-gradient-warm">Biggest Fans</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              whileHover={reduce ? undefined : { y: -6, rotate: 0 }}
              whileDrag={reduce ? undefined : { cursor: 'grabbing' }}
              drag={reduce ? false : true}
              dragConstraints={{ left: -20, right: 20, top: -10, bottom: 10 }}
              dragElastic={0.2}
              className={cn(
                'group relative rounded-3xl bg-white p-6 shadow-md clay md:p-7',
                t.rotate,
                t.tone,
              )}
            >
              <div className="paper-tape -top-3 left-8 rotate-[-6deg] rounded-sm" />
              <Quote className="absolute right-5 top-5 h-8 w-8 text-navy/10" />
              <div className="mb-3 flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-soft-yellow text-soft-yellow" />
                ))}
              </div>
              <p className="mb-5 font-body text-base leading-relaxed text-navy/80">{t.text}</p>
              <div className="flex items-center gap-3">
                <img src={IMAGES.parents[i % IMAGES.parents.length]} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow" loading="lazy" />
                <div>
                  <p className="font-display text-sm font-700 text-navy">{t.name}</p>
                  <p className="font-body text-xs font-600 text-navy/60">{t.child}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
