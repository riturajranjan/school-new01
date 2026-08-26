'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';
import { Reveal } from '@/components/decor/Reveal';
import { Cloud } from '@/components/decor/Decor';
import { cn } from '@/lib/utils';

const CONTACTS = [
  { icon: Phone, label: 'Call Us', value: '+91 98765 43210', tone: 'bg-coral/15', accent: 'text-coral' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210', tone: 'bg-leaf/15', accent: 'text-leaf' },
  { icon: Mail, label: 'Email', value: 'hello@littlesprout.in', tone: 'bg-sky/15', accent: 'text-sky' },
  { icon: MapPin, label: 'Visit Campus', value: '123 Learning Lane, Knowledge Park', tone: 'bg-soft-yellow/25', accent: 'text-[#B8860B]' },
];

export function Contact() {
  const reduce = useReducedMotion();
  return (
    <section id="contact" className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-stretch gap-8 md:grid-cols-2">
          {/* LEFT */}
          <div>
            <Reveal>
              <h2 className="font-display text-4xl font-700 text-navy md:text-5xl">
                Come Say Hello <span className="inline-block">👋</span>
              </h2>
              <p className="mt-4 max-w-md font-body text-base leading-relaxed text-navy/70">
                We&rsquo;d love to meet you and your little one. Reach out any time — we&rsquo;re always happy to chat.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CONTACTS.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={reduce ? undefined : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md clay"
                >
                  <span className={cn('flex h-11 w-11 items-center justify-center rounded-2xl', c.tone)}>
                    <c.icon className={cn('h-5 w-5', c.accent)} />
                  </span>
                  <div>
                    <p className="font-body text-xs font-700 uppercase tracking-wide text-navy/50">{c.label}</p>
                    <p className="font-display text-sm font-700 text-navy">{c.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-sky/10 p-4">
                <Clock className="h-5 w-5 text-sky" />
                <div>
                  <p className="font-body text-xs font-700 uppercase tracking-wide text-navy/50">School Timings</p>
                  <p className="font-display text-sm font-700 text-navy">Mon–Fri · 8:30am – 1:30pm</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — rounded map frame */}
          <Reveal delay={0.15}>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sky/30 to-leaf/20 p-6 shadow-lg clay-lg">
              {/* clouds */}
              <div className="absolute right-6 top-6 h-10 w-16 text-white/90 animate-float-slow">
                <Cloud />
              </div>
              <div className="absolute left-8 top-12 h-8 w-12 text-white/70 animate-float-slower">
                <Cloud delay={1} />
              </div>

              {/* map illustration */}
              <div className="relative h-full min-h-[260px] overflow-hidden rounded-[2rem] bg-cream/60">
                <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden>
                  {/* roads */}
                  <path d="M0 150 Q 100 120, 200 150 T 400 140" stroke="#FFD966" strokeWidth="8" fill="none" opacity="0.5" />
                  <path d="M150 0 Q 160 100, 180 150 T 200 300" stroke="#FFD966" strokeWidth="6" fill="none" opacity="0.4" />
                  <path d="M0 220 Q 150 240, 300 220 T 400 230" stroke="#A7E8DF" strokeWidth="6" fill="none" opacity="0.5" />
                  {/* blocks */}
                  <rect x="30" y="40" width="50" height="40" rx="6" fill="#B9A7F7" opacity="0.3" />
                  <rect x="240" y="50" width="60" height="50" rx="6" fill="#FF9D66" opacity="0.3" />
                  <rect x="50" y="180" width="55" height="45" rx="6" fill="#8FD694" opacity="0.3" />
                  <rect x="280" y="200" width="50" height="40" rx="6" fill="#74C7EC" opacity="0.3" />
                  {/* park */}
                  <circle cx="120" cy="200" r="25" fill="#8FD694" opacity="0.4" />
                  {/* pin location */}
                  <g>
                    <circle cx="180" cy="150" r="14" fill="#FF746C" />
                    <circle cx="180" cy="150" r="6" fill="#FFF9ED" />
                    <path d="M180 164 L180 185" stroke="#FF746C" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="180" cy="190" r="4" fill="#FF746C" opacity="0.5" />
                  </g>
                  {/* tiny school */}
                  <rect x="170" y="140" width="20" height="14" rx="2" fill="#FFF9ED" stroke="#263653" strokeWidth="1.5" />
                  <polygon points="166,140 180,130 194,140" fill="#FF746C" />
                </svg>
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 font-body text-xs font-700 text-navy shadow-md backdrop-blur">
                  📍 LittleSprout Preschool
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
