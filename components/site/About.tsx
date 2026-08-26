'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Brain, Rainbow, ArrowRight } from 'lucide-react';
import { DoodleUnderline, Star } from '@/components/decor/Decor';
import { Reveal } from '@/components/decor/Reveal';
import { IMAGES } from '@/lib/images';

const CHIPS = [
  { icon: Heart, label: 'Caring Environment', color: 'text-coral' },
  { icon: Brain, label: 'Curious Young Minds', color: 'text-sky' },
  { icon: Rainbow, label: 'Learning Through Play', color: 'text-leaf' },
];

export function About() {
  const reduce = useReducedMotion();
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="absolute left-[5%] top-[20%] h-8 w-8 text-soft-yellow opacity-60">
        <Star delay={0.5} />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        {/* LEFT — image collage */}
        <Reveal className="relative">
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-[2.5rem] shadow-xl clay-lg">
              <img
                src={IMAGES.about1}
                alt="Happy children at preschool"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            {/* circular image */}
            <motion.div
              initial={reduce ? undefined : { opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute -right-4 -top-6 h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-lg md:h-32 md:w-32"
            >
              <img src={IMAGES.about2} alt="Child playing" className="h-full w-full object-cover" loading="lazy" />
            </motion.div>
            {/* paper tape */}
            <div className="paper-tape -left-4 top-8 rotate-[-8deg] rounded-sm" />
            {/* flower doodle */}
            <svg viewBox="0 0 60 60" className="absolute -bottom-4 -left-6 h-16 w-16" aria-hidden>
              <circle cx="30" cy="30" r="6" fill="#FFD966" />
              {[...Array(6)].map((_, i) => (
                <ellipse key={i} cx="30" cy="14" rx="6" ry="10" fill="#FF9D66" transform={`rotate(${i * 60} 30 30)`} />
              ))}
            </svg>
            {/* floating star */}
            <div className="absolute -right-8 bottom-10 h-8 w-8 text-coral">
              <Star delay={1} />
            </div>
          </div>
        </Reveal>

        {/* RIGHT — story */}
        <div>
          <Reveal>
            <p className="mb-3 font-body text-sm font-700 uppercase tracking-wide text-coral">🌱 Our Little World</p>
            <h2 className="font-display text-4xl font-700 leading-tight text-navy md:text-5xl">
              A Happy Place to
              <span className="relative ml-2 inline-block">
                Learn, Play & Belong
                <DoodleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-soft-yellow" />
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-navy/70 md:text-lg">
              At LittleSprout, every corner is designed to spark wonder. We believe children learn best when they feel safe, loved and free to follow their curiosity — so we built a place that feels like a warm hug and a grand adventure all at once.
            </p>
          </Reveal>

          <div className="mt-7 flex flex-wrap gap-3">
            {CHIPS.map((c, i) => (
              <motion.div
                key={c.label}
                initial={reduce ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-body text-sm font-600 text-navy shadow-sm clay"
              >
                <c.icon className={`h-4 w-4 ${c.color}`} />
                {c.label}
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.3}>
            <a href="#learning" className="group mt-8 inline-flex items-center gap-2 font-body font-700 text-coral transition-colors hover:text-navy">
              Discover Our Story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
