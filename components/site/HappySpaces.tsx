'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/decor/Reveal';
import { IMAGES } from '@/lib/images';
import { cn } from '@/lib/utils';

const SPACES = [
  { name: 'Creative Classroom', img: IMAGES.spaces[0], rotate: '-rotate-3', tape: true },
  { name: 'Activity Zone', img: IMAGES.spaces[1], rotate: 'rotate-2', tape: false },
  { name: 'Indoor Play Area', img: IMAGES.spaces[2], rotate: '-rotate-1', tape: true },
  { name: 'Outdoor Playground', img: IMAGES.spaces[3], rotate: 'rotate-3', tape: false },
  { name: 'Reading Corner', img: IMAGES.spaces[4], rotate: 'rotate-1', tape: true },
  { name: 'Art Studio', img: IMAGES.spaces[5], rotate: '-rotate-2', tape: false },
  { name: 'Music & Movement Room', img: IMAGES.spaces[6], rotate: 'rotate-2', tape: true },
  { name: 'Nature Garden', img: IMAGES.spaces[7], rotate: '-rotate-1', tape: false },
];

export function HappySpaces() {
  const reduce = useReducedMotion();
  return (
    <section id="spaces" className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <p className="mb-2 font-body text-sm font-700 uppercase tracking-wide text-coral">Our Happy Spaces</p>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Little Rooms for <span className="text-gradient-cool">Big Imaginations</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {SPACES.map((s, i) => (
            <motion.div
              key={s.name}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              whileHover={reduce ? undefined : { y: -8, rotate: 0, scale: 1.03 }}
              className={cn('group relative bg-white p-3 pb-12 shadow-lg clay', s.rotate)}
            >
              {s.tape && <div className="paper-tape left-1/2 -top-3 -translate-x-1/2 rotate-[-4deg] rounded-sm" />}
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={s.img}
                  alt={s.name}
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-center font-display text-sm font-700 text-navy md:text-base">{s.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
