'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { IMAGES } from '@/lib/images';
import { cn } from '@/lib/utils';

const SHAPES = [
  'rounded-3xl aspect-square',
  'rounded-full aspect-square',
  'rounded-[2.5rem] aspect-[3/4]',
  'rounded-2xl aspect-[4/3]',
  'rounded-[2rem] aspect-[3/4]',
  'rounded-3xl aspect-square',
  'rounded-full aspect-square',
  'rounded-2xl aspect-[4/3]',
  'rounded-[2.5rem] aspect-square',
  'rounded-3xl aspect-[3/4]',
  'rounded-full aspect-square',
  'rounded-2xl aspect-[4/3]',
];

const ROTATES = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-1', '-rotate-2', 'rotate-2', '-rotate-1'];

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const close = () => setLightbox(null);
  const prev = () => setLightbox((v) => (v === null ? null : (v - 1 + IMAGES.gallery.length) % IMAGES.gallery.length));
  const next = () => setLightbox((v) => (v === null ? null : (v + 1) % IMAGES.gallery.length));

  return (
    <section id="gallery" className="relative overflow-hidden bg-gradient-to-b from-cream to-sky/15 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Tiny Moments.<br /><span className="text-gradient-warm">Big Memories.</span>
            </h2>
          </Reveal>
        </div>

        {/* masonry-ish columns */}
        <div className="columns-2 gap-3 md:columns-3 md:gap-5 [&>*]:mb-3 md:[&>*]:mb-5">
          {IMAGES.gallery.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => setLightbox(i)}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={reduce ? undefined : { scale: 1.03 }}
              className={cn(
                'group relative block w-full overflow-hidden shadow-md clay',
                SHAPES[i % SHAPES.length],
                ROTATES[i % ROTATES.length],
              )}
            >
              <img
                src={img}
                alt={`Gallery moment ${i + 1}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <span className="absolute inset-0 bg-navy/0 transition-colors group-hover:bg-navy/10" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/80 backdrop-blur-md p-4"
            onClick={close}
          >
            <button className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white" onClick={close} aria-label="Close">
              <X className="h-6 w-6" />
            </button>
            <button className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.img
              key={lightbox}
              src={IMAGES.gallery[lightbox]}
              alt="Gallery"
              initial={reduce ? undefined : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] max-w-[90vw] rounded-3xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
