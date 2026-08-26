'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { IMAGES } from '@/lib/images';
import { cn } from '@/lib/utils';

const POSTS = [
  { title: 'Helping Your Child Love Learning', excerpt: 'Simple ways to nurture curiosity at home — from bedtime stories to kitchen science.', img: IMAGES.blog[0], read: '4 min', tone: 'bg-sky/15' },
  { title: 'Why Play Matters in Early Childhood', excerpt: 'Play isn&rsquo;t just fun — it&rsquo;s how young brains wire themselves for life.', img: IMAGES.blog[1], read: '6 min', tone: 'bg-coral/15' },
  { title: 'Building Confidence in Preschoolers', excerpt: 'Small wins, big feelings. How to raise a child who believes in themselves.', img: IMAGES.blog[2], read: '5 min', tone: 'bg-leaf/15' },
];

export function Blog() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-sky/15 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
              Little Reads for<br /><span className="text-gradient-warm">Big Parenting Moments</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {POSTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={reduce ? undefined : { y: -8 }}
              className="group cursor-pointer overflow-hidden rounded-[2rem] bg-white shadow-md clay"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <span className={cn('absolute left-4 top-4 rounded-full px-3 py-1 font-body text-xs font-700 text-navy', p.tone)}>
                  Parenting
                </span>
              </div>
              <div className="p-5">
                <div className="mb-2 flex items-center gap-1.5 font-body text-xs font-600 text-navy/50">
                  <Clock className="h-3.5 w-3.5" />
                  {p.read} read
                </div>
                <h3 className="mb-2 font-display text-lg font-700 leading-snug text-navy">{p.title}</h3>
                <p className="mb-4 font-body text-sm leading-relaxed text-navy/70">{p.excerpt}</p>
                <span className="inline-flex items-center gap-1.5 font-body text-sm font-700 text-coral transition-colors group-hover:text-navy">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
