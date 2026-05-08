"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { FlowerAccent } from "./FlowerAccent";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const STATS = [
  { value: "25+",  label: "Years of Excellence" },
  { value: "5K+",  label: "Brides Adorned"       },
  { value: "200+", label: "Celebrities Styled"    },
  { value: "#1",   label: "In Sri Lanka"          },
] as const;

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const inView     = useInView(textRef, { once: true, margin: "-12% 0px" });

  /* Parallax on the "image" panel */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      id="atelier"
      className="relative overflow-hidden bg-bonitha-charcoal py-32 lg:py-48"
      aria-label="Brand Story"
    >
      {/* Atmospheric radial gold glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 75% 50%,rgba(212,175,55,0.06) 0%,transparent 70%)",
        }}
      />
      
      {/* Floating floral accent - fills the empty bottom-left corner */}
      <FlowerAccent src="/2.svg" className="bottom-[-10%] left-[-5%] w-72 invert md:w-[36rem]" targetOpacity={0.12} />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 md:px-14 lg:grid-cols-2 lg:gap-24">

        {/* ── Left: cinematic "image" panel ── */}
        <div className="relative h-[480px] overflow-hidden lg:h-[640px]">
          <motion.div
            className="absolute inset-0"
            style={{ y: imageY }}
          >
            {/* Photographic gradient — warm bridal atelier */}
            <div
              className="absolute inset-[-10%]"
              style={{
                background:
                  "linear-gradient(150deg,#1A1209 0%,#2E1D0D 30%,#3D2510 55%,#1A1209 100%)",
              }}
            />
            {/* Gold atmosphere */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 55% 60% at 40% 45%,rgba(212,175,55,0.22) 0%,transparent 65%)",
              }}
            />
            {/* Silk-grain overlay */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 8px)",
              }}
            />
          </motion.div>

          {/* Gold frame accent — top-left corner */}
          <div className="absolute left-6 top-6 z-10 h-16 w-px bg-bonitha-gold/40" />
          <div className="absolute left-6 top-6 z-10 h-px w-16 bg-bonitha-gold/40" />

          {/* Bottom-right corner frame */}
          <div className="absolute bottom-6 right-6 z-10 h-16 w-px bg-bonitha-gold/40" />
          <div className="absolute bottom-6 right-6 z-10 h-px w-16 bg-bonitha-gold/40" />

          {/* Caption */}
          <p className="absolute bottom-8 left-8 z-10 font-sans text-[8px] tracking-[0.35em] uppercase text-bonitha-gold/40">
            Salon Bonitha — Colombo
          </p>
        </div>

        {/* ── Right: narrative text ── */}
        <div ref={textRef}>
          <motion.p
            className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
          >
            The Bonitha Legacy
          </motion.p>

          <div className="overflow-hidden mb-8">
            <motion.h2
              className="font-serif font-light leading-[1.1] text-bonitha-silk"
              style={{ fontSize: "clamp(2.2rem, 4vw, 4.2rem)" }}
              initial={{ y: "100%", opacity: 0 }}
              animate={inView ? { y: "0%", opacity: 1 } : {}}
              transition={{ duration: 1.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Born from a vision.
              <br />
              <span className="italic text-bonitha-gold/80">Perfected through passion.</span>
            </motion.h2>
          </div>

          <motion.div
            className="mb-2 h-px w-12 bg-bonitha-gold/40"
            initial={{ scaleX: 0, originX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
          />

          <motion.p
            className="mb-4 font-sans text-[13px] leading-[1.9] text-bonitha-silk/45"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          >
            Born in the heart of Colombo, Salon Bonitha has been weaving
            dreams into reality for over two decades. What began as a singular
            vision — to create extraordinary beauty experiences for Sri Lanka&apos;s
            most discerning brides — has grown into a legacy that resonates
            across the island and beyond.
          </motion.p>

          <motion.p
            className="mb-14 font-sans text-[13px] leading-[1.9] text-bonitha-silk/45"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
          >
            Our atelier is a sanctuary where every bride is treated as a work
            of art — where traditional Sri Lankan elegance meets contemporary
            sophistication, and where your story becomes our canvas.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="mb-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-bonitha-silk/10 pt-10 sm:grid-cols-4"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.65, ease: EASE }}
          >
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p
                  className="font-serif font-light text-bonitha-gold"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.8rem)" }}
                >
                  {value}
                </p>
                <p className="mt-1 font-sans text-[9.5px] tracking-[0.22em] uppercase text-bonitha-silk/35">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
          >
            <Link
              href="#"
              className="group inline-flex items-center gap-4 font-sans text-[10px] tracking-[0.28em] uppercase text-bonitha-silk/50 hover:text-bonitha-gold transition-colors duration-300"
            >
              Discover Our Story
              <span className="h-px w-8 bg-current transition-all duration-400 group-hover:w-14" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
