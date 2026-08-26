'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Cloud, Flower, TreePine, School, Check } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { IMAGES } from '@/lib/images';
import { cn } from '@/lib/utils';

const PROGRAMS = [
  {
    name: 'Tiny Explorers',
    age: 'Age 2–3',
    env: 'Cloud',
    icon: Cloud,
    image: IMAGES.programCloud,
    accent: 'bg-sky/20',
    accentText: 'text-sky',
    accentBorder: 'ring-sky/40',
    desc: 'A gentle first step into the world — sensory play, soft routines and lots of cuddles help our littlest ones feel safe and curious.',
    activities: ['Sensory Play', 'Rhyme & Music', 'Soft Motor Skills', 'Nurturing Care'],
  },
  {
    name: 'Little Discoverers',
    age: 'Age 3–4',
    env: 'Garden',
    icon: Flower,
    image: IMAGES.programGarden,
    accent: 'bg-leaf/20',
    accentText: 'text-leaf',
    accentBorder: 'ring-leaf/40',
    desc: 'Curiosity blooms as children explore colors, shapes, sounds and friendships through guided play and hands-on discovery.',
    activities: ['Color & Shape Play', 'Story Circle', 'Outdoor Exploration', 'Friendship Building'],
  },
  {
    name: 'Curious Creators',
    age: 'Age 4–5',
    env: 'Playground',
    icon: TreePine,
    image: IMAGES.programPlayground,
    accent: 'bg-soft-yellow/25',
    accentText: 'text-[#B8860B]',
    accentBorder: 'ring-soft-yellow/50',
    desc: 'Imagination takes flight with art, building, storytelling and movement — building confidence one creation at a time.',
    activities: ['Art & Craft', 'Building Blocks', 'Dramatic Play', 'Early Literacy'],
  },
  {
    name: 'Future Flyers',
    age: 'Age 5–6',
    env: 'Little School',
    icon: School,
    image: IMAGES.programSchool,
    accent: 'bg-coral/15',
    accentText: 'text-coral',
    accentBorder: 'ring-coral/40',
    desc: 'Ready for big school! We strengthen phonics, numbers, independence and social skills so every child flies into kindergarten with confidence.',
    activities: ['Phonics & Reading', 'Number Play', 'Independence Skills', 'Group Projects'],
  },
];

export function Programs() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const p = PROGRAMS[active];

  return (
    <section id="programs" className="relative overflow-hidden bg-gradient-to-b from-sky/20 to-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <p className="mb-2 font-body text-sm font-700 uppercase tracking-wide text-coral">🎒 Growing One Beautiful Step at a Time</p>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Programs Made For<br /><span className="text-gradient-warm">Every Little Explorer</span>
            </h2>
          </Reveal>
        </div>

        {/* journey path */}
        <div className="mb-10 flex items-center justify-between">
          {PROGRAMS.map((prog, i) => (
            <button
              key={prog.name}
              onClick={() => setActive(i)}
              className="group relative flex flex-1 flex-col items-center"
            >
              <span
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-full ring-2 transition-all md:h-16 md:w-16',
                  i === active ? cn('bg-white', prog.accentBorder, 'ring-4 scale-110') : 'bg-white/60 ring-transparent',
                )}
              >
                <prog.icon className={cn('h-5 w-5 md:h-7 md:w-7', i === active ? prog.accentText : 'text-navy/40')} />
              </span>
              <span className={cn('mt-2 hidden text-center font-display text-xs font-700 md:block md:text-sm', i === active ? 'text-navy' : 'text-navy/50')}>
                {prog.env}
              </span>
              {i < PROGRAMS.length - 1 && (
                <svg className="absolute left-[60%] top-6 h-1 w-[80%] md:top-8" viewBox="0 0 100 4" preserveAspectRatio="none">
                  <line x1="0" y1="2" x2="100" y2="2" stroke="#FFD966" strokeWidth="3" strokeDasharray="4 6" strokeLinecap="round" />
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* main display */}
        <div className="grid items-center gap-8 rounded-[2.5rem] bg-white/70 p-6 shadow-lg clay-lg backdrop-blur md:grid-cols-2 md:p-10">
          <div className="relative overflow-hidden rounded-3xl shadow-lg">
            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={p.image}
                alt={p.name}
                initial={reduce ? undefined : { opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </AnimatePresence>
            <div className={cn('absolute left-4 top-4 rounded-full px-4 py-1.5 font-body text-sm font-700 text-navy', p.accent)}>
              {p.age}
            </div>
          </div>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? undefined : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <h3 className="font-display text-3xl font-700 text-navy md:text-4xl">{p.name}</h3>
                <p className="mt-4 font-body text-base leading-relaxed text-navy/70">{p.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.activities.map((a) => (
                    <span key={a} className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 font-body text-xs font-600 text-navy shadow-sm">
                      <Check className={cn('h-3.5 w-3.5', p.accentText)} />
                      {a}
                    </span>
                  ))}
                </div>
                <a href="#contact" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-3 font-body text-sm font-700 text-white shadow-md transition-transform hover:-translate-y-0.5">
                  Enquire About This Program
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
