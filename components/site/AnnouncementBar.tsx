'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export function AnnouncementBar() {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY < 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduce ? undefined : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-40 overflow-hidden bg-navy text-cream"
        >
          <div className="relative flex items-center justify-center gap-2 px-4 py-2 text-center">
            <Sparkles className="hidden h-4 w-4 shrink-0 text-soft-yellow sm:block" />
            <p className="font-body text-xs font-600 sm:text-sm">
              <span className="mr-1.5">🎈</span>
              Admissions Open 2026–27 — Give Your Little Explorer a Beautiful Beginning
            </p>
            <a
              href="#contact"
              className="group ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-soft-yellow px-3 py-1 text-xs font-700 text-navy transition-transform hover:scale-105"
            >
              Enquire Now
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
