'use client';

import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Plane, Compass, Star, Shield, Palette, ArrowRight } from 'lucide-react';
import { Cloud, Star as DStar, Blob } from '@/components/decor/Decor';
import { WaveDivider, ToyBus } from '@/components/decor/Dividers';
import { IMAGES } from '@/lib/images';

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) / 40);
    my.set((e.clientY - r.top - r.height / 2) / 40);
  };

  const x1 = useTransform(sx, (v) => v * -1.5);
  const y1 = useTransform(sy, (v) => v * -1.5);
  const x2 = useTransform(sx, (v) => v * 1.2);
  const y2 = useTransform(sy, (v) => v * 1.2);

  return (
    <section id="home" className="relative min-h-[88vh] overflow-hidden bg-gradient-to-b from-sky/40 via-cream to-cream pt-28 md:pt-32">
      {/* floating clouds */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[6%] top-[12%] h-16 w-24 text-white/90 animate-float-slow md:h-24 md:w-40">
          <Cloud />
        </div>
        <div className="absolute right-[8%] top-[8%] h-14 w-20 text-white/80 animate-float-slower md:h-20 md:w-32">
          <Cloud delay={1} />
        </div>
        <div className="absolute left-[40%] top-[4%] h-10 w-16 text-white/70 animate-float-slow md:h-16 md:w-24">
          <Cloud delay={2} />
        </div>
      </div>

      {/* sun */}
      <motion.div
        className="absolute right-[12%] top-[18%] h-20 w-20 md:h-28 md:w-28"
        initial={reduce ? undefined : { y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="relative h-full w-full">
          <div className="absolute inset-0 rounded-full bg-soft-yellow/40 blur-xl" />
          <div className="absolute inset-2 rounded-full bg-soft-yellow" />
          <div className="absolute inset-0 animate-spin-slow">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 h-2 w-8 origin-left -translate-y-1/2 rounded-full bg-soft-yellow"
                style={{ transform: `rotate(${i * 45}deg) translateY(-1px)` }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-20 md:grid-cols-2 md:gap-6 md:px-6">
        {/* LEFT */}
        <div onMouseMove={handleMove} className="relative z-10">
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 font-body text-xs font-700 text-navy shadow-sm backdrop-blur md:text-sm"
          >
            <span className="text-base">🌈</span>
            Where Little Minds Grow Big Dreams
          </motion.div>

          <h1 className="font-display text-5xl font-700 leading-[1.05] text-navy sm:text-6xl md:text-7xl">
            {['Play. Explore.', 'Imagine.'].map((line, i) => (
              <motion.span
                key={line}
                initial={reduce ? undefined : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
            <motion.span
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative block"
            >
              <span className="text-gradient-warm">Grow.</span>
              <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full" fill="none" preserveAspectRatio="none">
                <motion.path
                  d="M4 8 C 40 2, 80 12, 120 7 S 180 2, 196 8"
                  stroke="#FF746C"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={reduce ? undefined : { pathLength: 0 }}
                  animate={reduce ? undefined : { pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                />
              </svg>
            </motion.span>
          </h1>

          <motion.p
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-6 max-w-md font-body text-base leading-relaxed text-navy/70 md:text-lg"
          >
            Create a nurturing preschool experience where children discover the joy of learning through imagination, creativity, friendships and meaningful play.
          </motion.p>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-coral px-6 py-3.5 font-body font-700 text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Plane className="h-4 w-4" />
              Book a School Visit
            </a>
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-navy/15 bg-white/60 px-6 py-3.5 font-body font-700 text-navy backdrop-blur transition-all hover:border-navy/30 hover:bg-white"
            >
              Explore Our Programs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-body text-xs font-600 text-navy/70 md:text-sm"
          >
            <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-soft-yellow text-soft-yellow" /> Loving Teachers</span>
            <span className="inline-flex items-center gap-1.5"><Shield className="h-4 w-4 text-leaf" /> Safe Campus</span>
            <span className="inline-flex items-center gap-1.5"><Palette className="h-4 w-4 text-coral" /> Play-Based Learning</span>
          </motion.div>
        </div>

        {/* RIGHT — storytelling composition */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mx-auto h-[340px] w-full max-w-md sm:h-[440px] md:h-[520px]"
          onMouseMove={handleMove}
        >
          {/* blob bg */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-[90%] w-[90%] text-peach/30">
              <Blob className="h-full w-full animate-float-slow" />
            </div>
          </div>

          {/* main image in blob mask */}
          <motion.div
            style={{ x: x1, y: y1 }}
            className="absolute inset-[8%] overflow-hidden mask-blob shadow-2xl"
          >
            <img
              src={IMAGES.hero}
              alt="Happy preschool children playing together"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </motion.div>

          {/* floating ABC blocks */}
          <motion.div
            style={{ x: x2, y: y2 }}
            className="absolute -left-2 top-6 flex gap-2"
          >
            {['A', 'B', 'C'].map((l, i) => (
              <motion.div
                key={l}
                initial={reduce ? undefined : { opacity: 0, y: -20, rotate: -10 }}
                animate={{ opacity: 1, y: 0, rotate: i * 6 - 6 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.12 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral font-display text-lg font-700 text-white shadow-lg md:h-12 md:w-12"
              >
                {l}
              </motion.div>
            ))}
          </motion.div>

          {/* floating star */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="absolute right-4 top-2 h-10 w-10 text-soft-yellow"
          >
            <DStar />
          </motion.div>

          {/* small circular image */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute -bottom-2 -left-3 h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-xl md:h-28 md:w-28"
          >
            <img src={IMAGES.heroAlt} alt="Children learning" className="h-full w-full object-cover" loading="lazy" />
          </motion.div>

          {/* rainbow arc */}
          <svg viewBox="0 0 200 100" className="absolute -right-4 bottom-10 h-20 w-32 opacity-80" fill="none" aria-hidden>
            <path d="M10 90 A90 90 0 0 1 190 90" stroke="#FF746C" strokeWidth="8" strokeLinecap="round" />
            <path d="M22 90 A78 78 0 0 1 178 90" stroke="#FF9D66" strokeWidth="8" strokeLinecap="round" />
            <path d="M34 90 A66 66 0 0 1 166 90" stroke="#FFD966" strokeWidth="8" strokeLinecap="round" />
            <path d="M46 90 A54 54 0 0 1 154 90" stroke="#8FD694" strokeWidth="8" strokeLinecap="round" />
            <path d="M58 90 A42 42 0 0 1 142 90" stroke="#74C7EC" strokeWidth="8" strokeLinecap="round" />
          </svg>

          {/* compass badge */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            className="absolute -right-1 bottom-1 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg md:h-16 md:w-16"
          >
            <Compass className="h-7 w-7 text-coral md:h-8 md:w-8" />
          </motion.div>
        </motion.div>
      </div>

      {/* wave transition with bus */}
      <div className="absolute bottom-0 left-0 right-0">
        <WaveDivider color="hsl(var(--soft-yellow))" />
        <div className="relative h-0">
          <ToyBus className="bottom-3 left-0" />
        </div>
      </div>
    </section>
  );
}
