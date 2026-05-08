"use client";

import { useRef, useState } from "react";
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
    gradient:
      "linear-gradient(155deg,#1C1006 0%,#2E1D09 40%,#5C3D24 70%,#C4A882 100%)",
  },
  {
    id: 2, index: "02",
    category: "Signature Service",
    title: "Haute Coiffure",
    subtitle: "Hair Architecture",
    description:
      "Sculptural hair styling that draws on Sri Lanka's rich cultural heritage. Whether a towering Kandyan crown or a fluid contemporary wave, each style is an original work of art.",
    gradient:
      "linear-gradient(155deg,#060402 0%,#0D0806 40%,#1E1209 70%,#2E1B0F 100%)",
  },
  {
    id: 3, index: "03",
    category: "Signature Service",
    title: "Heirloom Embroidery",
    subtitle: "Saree & Attire",
    description:
      "The mastery of Kandyan, Osariya, and modern draping styles. Precision pleats and architectural folds draped so immaculately it holds through your entire ceremony.",
    gradient:
      "linear-gradient(155deg,#140810 0%,#3D1525 40%,#8B2550 70%,#D4AF37 100%)",
  },
  {
    id: 4, index: "04",
    category: "Signature Service",
    title: "Skin Artistry",
    subtitle: "The Perfect Canvas",
    description:
      "Pre-wedding skincare rituals and foundational artistry that ensures a luminous, breathing canvas for your most important moments in any light.",
    gradient:
      "linear-gradient(155deg,#120C04 0%,#3D2910 40%,#6B4A1E 70%,#D4AF37 100%)",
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

        <div className="sticky top-0 h-screen overflow-hidden">

          {/* ── Layer 1: Full-bleed gradient "photo" ── */}
          <div className="absolute inset-0">
            <AnimatePresence mode="sync">
              <motion.div
                key={`bg-${activeIdx}`}
                className="absolute inset-0"
                style={{ background: work.gradient }}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.9, ease: EASE }}
              />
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

          {/* ── Layer 2 (desktop): Solid alabaster left panel ── */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-[46%] bg-bonitha-alabaster" />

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
            <div className="relative flex flex-col justify-between w-full lg:w-[46%] p-8 sm:p-12 lg:p-20">

              {/* Top: label + counter */}
              <div className="flex items-center justify-between">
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
                className="absolute left-4 lg:left-10 top-1/2 -translate-y-[55%] select-none pointer-events-none"
                aria-hidden
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`ghost-${activeIdx}`}
                    className="font-serif font-light leading-none text-white/[0.05] lg:text-bonitha-charcoal/[0.05]"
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
                  className="relative z-10 flex flex-col gap-4"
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

          {/* View all — bottom right */}
          <div className="absolute bottom-10 right-14 z-20 hidden lg:block">
            <Link
              href="#collections"
              className="group inline-flex items-center gap-3 font-sans text-[9px] tracking-[0.28em] uppercase text-white/35 hover:text-bonitha-gold transition-colors duration-300"
            >
              View Full Gallery
              <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10" />
            </Link>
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
