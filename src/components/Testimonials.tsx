"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FlowerAccent } from "./FlowerAccent";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const TESTIMONIALS = [
  {
    quote:
      "Bonitha didn't just do my makeup — they read my soul and painted it on my face. Every guest asked who was responsible for my look. I could only smile and say, 'the best in Sri Lanka.'",
    name:  "Dilini Perera",
    role:  "Bride · Colombo, 2024",
    note:  "Bridal & Hair Package",
  },
  {
    quote:
      "I've been styled by teams across three continents, from London to Mumbai. Bonitha is in a league entirely of their own. The precision, the intuition, the warmth — I return for every major event.",
    name:  "Dinusha Ponnamperuma",
    role:  "Actress · Television",
    note:  "Celebrity Styling",
  },
  {
    quote:
      "Our Kandyan saree draping was so architecturally perfect it stayed immaculate through eight hours of ceremony, dancing, and a seven-course meal. That is not skill. That is artistry.",
    name:  "Nishani Fernando",
    role:  "Bride · Kandy, 2024",
    note:  "Saree Draping & Bridal",
  },
  {
    quote:
      "From the first consultation, I knew I was in extraordinary hands. They understood not just what I wanted, but who I am. My engagement look was the most beautiful I have ever felt.",
    name:  "Amaya Wickramasinghe",
    role:  "Bride · Galle, 2024",
    note:  "Engagement & Mehndi",
  },
] as const;

export function Testimonials() {
  const [active, setActive]   = useState(0);
  const [direction, setDir]   = useState(1);
  const sectionRef            = useRef<HTMLElement>(null);
  const inView                = useInView(sectionRef, { once: true, margin: "-12% 0px" });

  const go = (next: number) => {
    setDir(next > active ? 1 : -1);
    setActive(next);
  };
  const prev = () => go((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => go((active + 1) % TESTIMONIALS.length);

  const variants = {
    enter:  (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40, transition: { duration: 0.4 } }),
  };

  const t = TESTIMONIALS[active];

  return (
    <section
      ref={sectionRef}
      className="relative bg-bonitha-alabaster py-32 lg:py-48 overflow-hidden"
      aria-label="Testimonials"
    >
      {/* Floating floral accent - centers vertically on the empty right side */}
      <FlowerAccent src="/4.svg" className="top-1/2 right-[-5%] w-64 md:right-[-2%] md:w-[30rem] -translate-y-1/2" targetOpacity={0.12} />

      <div className="mx-auto max-w-7xl px-8 md:px-14">

        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              className="mb-4 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              Voices of Bonitha
            </motion.p>
            <motion.h2
              className="font-serif font-light text-bonitha-charcoal"
              style={{ fontSize: "clamp(2.2rem, 4vw, 4.5rem)" }}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              From Our Brides
            </motion.h2>
          </div>

          {/* Navigation arrows */}
          <div className="mt-8 flex items-center gap-4 md:mt-0">
            {[{ fn: prev, label: "← Previous", dir: "prev" }, { fn: next, label: "Next →", dir: "next" }].map(({ fn, label }) => (
              <button
                key={label}
                onClick={fn}
                className="group flex h-12 w-12 items-center justify-center border border-bonitha-charcoal/20 hover:border-bonitha-gold hover:text-bonitha-gold transition-all duration-300 font-sans text-sm text-bonitha-charcoal/50"
                aria-label={label}
              >
                <span className="transition-transform duration-300 group-hover:scale-110">
                  {label.startsWith("←") ? "←" : "→"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Testimonial card */}
        <div className="relative min-h-[320px]">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={active}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_auto]"
            >
              {/* Quote block */}
              <div className="flex flex-col justify-between">
                {/* Decorative open-quote mark */}
                <div
                  className="mb-6 font-serif font-light leading-none text-bonitha-gold/25 select-none"
                  style={{ fontSize: "8rem", lineHeight: 0.7 }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                <blockquote
                  className="font-serif font-light italic leading-relaxed text-bonitha-charcoal"
                  style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.9rem)" }}
                >
                  {t.quote}
                </blockquote>

                <div className="mt-10 flex items-center gap-5">
                  <div className="h-px w-12 bg-bonitha-gold" />
                  <div>
                    <p className="font-sans text-sm font-medium tracking-wide text-bonitha-charcoal">
                      {t.name}
                    </p>
                    <p className="mt-0.5 font-sans text-[10px] tracking-[0.2em] uppercase text-bonitha-charcoal/40">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Service tag — right column */}
              <div className="hidden lg:flex flex-col items-end justify-end">
                <div className="border border-bonitha-gold/25 px-5 py-3">
                  <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-bonitha-gold/60 whitespace-nowrap">
                    {t.note}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="mt-12 flex items-center gap-2.5">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`h-px transition-all duration-400 ${
                i === active
                  ? "w-10 bg-bonitha-gold"
                  : "w-4 bg-bonitha-charcoal/20 hover:bg-bonitha-charcoal/40"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
