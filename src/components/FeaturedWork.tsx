"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

const WORKS = [
  {
    id: 1, index: "01",
    category: "Signature Service",
    title: "Couture Makeup",
    subtitle: "Bespoke Artistry",
    description:
      "A complete transformation from the first trial to the altar. We study your features, your heritage, and your vision to craft a look that is unmistakably yours.",
    image: "p-11.webp",
    gradient:
      "linear-gradient(155deg, rgba(28,16,6,0.25) 0%, rgba(46,29,9,0.35) 40%, rgba(92,61,36,0.7) 70%, rgba(196,168,130,0.6) 100%)",
  },
  {
    id: 2, index: "02",
    category: "Signature Service",
    title: "Haute Coiffure",
    subtitle: "Hair Architecture",
    description:
      "Sculptural hair styling that draws on Sri Lanka's rich cultural heritage. Whether a towering Kandyan crown or a fluid contemporary wave, each style is an original work of art.",
    image: "p-25.webp",
    gradient:
      "linear-gradient(155deg, rgba(6,4,2,0.75) 0%, rgba(13,8,6,0.65) 40%, rgba(30,18,9,0.7) 70%, rgba(46,27,15,0.6) 100%)",
  },
  {
    id: 3, index: "03",
    category: "Signature Service",
    title: "Heirloom Embroidery",
    subtitle: "Saree & Attire",
    description:
      "The mastery of Kandyan, Osariya, and modern draping styles. Precision pleats and architectural folds draped so immaculately it holds through your entire ceremony.",
    image: "p-23.webp",
    gradient:
      "linear-gradient(155deg, rgba(20,8,16,0.95) 0%, rgba(61,21,37,0.65) 40%, rgba(139,37,80,0.7) 70%, rgba(212,175,55,0.5) 100%)",
  },
  {
    id: 4, index: "04",
    category: "Signature Service",
    title: "Skin Artistry",
    subtitle: "The Perfect Canvas",
    description:
      "Pre-wedding skincare rituals and foundational artistry that ensures a luminous, breathing canvas for your most important moments in any light.",
    image: "test-2.png",
    gradient:
      "linear-gradient(155deg, rgba(18,12,4,0.95) 0%, rgba(61,41,16,0.85) 40%, rgba(107,74,30,0.7) 70%, rgba(212,175,55,0.5) 100%)",
  },
] as const;

export function FeaturedWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const n = WORKS.length;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActiveIdx(Math.min(Math.floor(v * n), n - 1));
  });

  const work = WORKS[activeIdx];

  return (
    <section id="collections" aria-label="Featured Work">
      {/* Scroll container — N viewports tall so sticky child has room */}
      <div ref={containerRef} style={{ height: `${n * 100}vh` }}>

        <div className="sticky top-0 h-screen overflow-hidden bg-bonitha-alabaster">

          {/* ── Layer 1: Image Background ── */}
          <div className="absolute inset-0 lg:top-8 lg:bottom-8 lg:right-8 lg:left-[48%] lg:rounded-xl overflow-hidden shadow-2xl">
            <AnimatePresence mode="sync">
              <motion.div
                key={`bg-${activeIdx}`}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <Image
                  src={`/${work.image}`}
                  alt={work.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0" style={{ background: work.gradient }} />
              </motion.div>
            </AnimatePresence>

            {/* Silk-weave grain */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.035]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 10px)",
              }}
            />
          </div>

          {/* ── Layer 3 (mobile): bottom vignette so text is legible ── */}
          <div
            className="absolute inset-x-0 bottom-0 h-4/5 lg:hidden pointer-events-none"
            style={{
              background:
                "linear-gradient(to top,rgba(6,4,2,0.92) 0%,rgba(6,4,2,0.3) 60%,transparent 100%)",
            }}
          />

          {/* ── Content layer ── */}
          <div className="absolute inset-0 z-10 flex">

            {/* ── INFO PANEL ── */}
            <div className="relative flex flex-col w-full lg:w-[46%] h-full p-8 sm:p-12 lg:p-20">

              {/* Top: label + counter */}
              <div className="flex items-center justify-between mb-auto">
                <p className="font-sans text-[8.5px] tracking-[0.42em] uppercase text-bonitha-gold/70">
                  Our Portfolio
                </p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`counter-${activeIdx}`}
                    className="font-sans text-[8.5px] tracking-[0.32em] text-white/30 lg:text-bonitha-charcoal/25"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    {work.index} — {String(n).padStart(2, "0")}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Ghost number — centred behind content */}
              <div
                className="absolute left-4 lg:left-10 top-1/2 translate-y-[-55%] select-none pointer-events-none"
                aria-hidden
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`ghost-${activeIdx}`}
                    className="font-serif font-light leading-none text-white/5 lg:text-bonitha-charcoal/5"
                    style={{ fontSize: "clamp(8rem, 22vw, 26rem)" }}
                    initial={{ y: 90, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -65, opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE_SILK }}
                  >
                    {work.index}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Bottom: active work info */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`info-${activeIdx}`}
                  className="relative z-10 flex flex-col gap-4 mb-8 lg:mb-10"
                >
                  {/* Category */}
                  <motion.p
                    className="font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 14 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    {work.category}
                  </motion.p>

                  {/* Title — curtain */}
                  <div className="overflow-hidden">
                    <motion.h2
                      className="font-serif font-light leading-[1.04] text-white lg:text-bonitha-charcoal"
                      style={{ fontSize: "clamp(2rem, 3.5vw, 4.2rem)" }}
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.65, ease: EASE_SILK }}
                    >
                      {work.title}
                    </motion.h2>
                  </div>

                  {/* Gold rule */}
                  <motion.div
                    className="h-px w-10 bg-bonitha-gold"
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: 1 }}
                    exit={{ scaleX: 0, originX: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  />

                  {/* Description */}
                  <motion.p
                    className="font-sans text-[12px] leading-[1.85] text-white/50 lg:text-bonitha-charcoal/50 max-w-sm"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 }}
                  >
                    {work.description}
                  </motion.p>

                  {/* Subtitle */}
                  <motion.p
                    className="font-sans text-[9px] tracking-[0.32em] uppercase text-white/30 lg:text-bonitha-charcoal/25"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    {work.subtitle}
                  </motion.p>
                </motion.div>
              </AnimatePresence>

              {/* View Full Gallery Link */}
              <div className="pt-6 border-t border-white/15 lg:border-bonitha-charcoal/15 shrink-0">
                <Link
                  href="/collection"
                  className="group inline-flex items-center gap-3 font-sans text-[10px] tracking-[0.28em] uppercase text-white/70 lg:text-bonitha-charcoal/70 hover:text-bonitha-gold lg:hover:text-bonitha-gold transition-colors duration-300"
                >
                  View Full Gallery
                  <span className="h-px w-8 bg-current transition-all duration-300 group-hover:w-12" />
                </Link>
              </div>
            </div>

            {/* ── RIGHT SPACER + progress indicators (desktop) ── */}
            <div className="hidden lg:flex flex-1 flex-col justify-center items-end pr-12">
              <div className="flex flex-col gap-3 items-center">
                {WORKS.map((_, i) => (
                  <div
                    key={i}
                    className="w-px transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                    style={{
                      height: i === activeIdx ? "36px" : "10px",
                      backgroundColor:
                        i === activeIdx
                          ? "#D4AF37"
                          : "rgba(255,255,255,0.22)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Scroll hint — first panel, mobile */}
          <AnimatePresence>
            {activeIdx === 0 && (
              <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
              >
                <motion.div
                  className="h-10 w-px bg-white/25"
                  animate={{ scaleY: [0, 1, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                />
                <p className="font-sans text-[8px] tracking-[0.38em] uppercase text-white/25">
                  Scroll
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
