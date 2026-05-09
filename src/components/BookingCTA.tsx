"use client";

import { useRef, MouseEvent } from "react";
import Link from "next/link";
import { motion, useInView, useSpring, useMotionValue, useTransform } from "framer-motion";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

export function BookingCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const inView     = useInView(textRef, { once: true, margin: "-12% 0px" });

  /* ── Interactive Bride Animation Logic ── */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 200 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 200 });

  const imageX = useTransform(smoothX, [-1, 1], ["-4%", "4%"]);
  const imageY = useTransform(smoothY, [-1, 1], ["-4%", "4%"]);

  const handleMouseMove = (e: MouseEvent) => {
    if (!sectionRef.current) return;
    const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x * 2);
    mouseY.set(y * 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[85vh] overflow-hidden bg-bonitha-alabaster flex flex-col lg:flex-row items-stretch"
      aria-label="Book an appointment"
    >
      {/* ── Left: Text Content ── */}
      <div
        ref={textRef}
        className="relative z-10 flex w-full lg:w-1/2 flex-col justify-center px-8 py-24 md:px-14 lg:px-24"
      >
        {/* Eyebrow */}
        <motion.p
          className="mb-8 font-sans text-[9px] tracking-[0.55em] uppercase text-bonitha-charcoal/60"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          Private Consultations
        </motion.p>

        {/* Display words */}
        <div className="mb-8">
          {["YOUR", "STORY", "BEGINS."].map((word, i) => (
            <div key={word} className="overflow-hidden leading-[1.05]">
              <motion.h2
                className="font-serif font-light text-bonitha-charcoal"
                style={{ fontSize: "clamp(3.5rem, 6vw, 6.5rem)" }}
                initial={{ y: "108%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.2, ease: EASE_SILK, delay: i * 0.15 + 0.1 }}
              >
                {word}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* Gold rule */}
        <motion.div
          className="mb-8 h-px w-16 origin-left bg-bonitha-charcoal/20"
          initial={{ scaleX: 0, originX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.6, ease: EASE }}
        />

        {/* Sub-copy */}
        <motion.p
          className="mb-12 max-w-md font-serif italic font-light text-lg leading-relaxed text-bonitha-charcoal/70 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
        >
          Every extraordinary bride begins with a single conversation.
          Reserve your private consultation today to begin the journey.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
        >
          <Link
            href="mailto:hello@salonbonitha.lk"
            className="group relative inline-block overflow-hidden border border-bonitha-charcoal/30 px-10 py-4 font-sans text-[10px] tracking-[0.3em] uppercase text-bonitha-charcoal hover:text-bonitha-alabaster transition-colors duration-500"
          >
            <span
              className="absolute inset-0 -translate-x-full bg-bonitha-charcoal transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-x-0"
              aria-hidden="true"
            />
            <span className="relative">Book Appointment</span>
          </Link>

          <Link
            href="tel:+94112345678"
            className="inline-block font-sans text-[10px] tracking-[0.3em] uppercase text-bonitha-charcoal/50 hover:text-bonitha-charcoal transition-colors duration-300"
          >
            +94 11 234 5678
          </Link>
        </motion.div>

        {/* Contact details */}
        <motion.div
          className="mt-16 flex flex-col gap-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
        >
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-bonitha-charcoal/40">
            Colombo 03, Sri Lanka&nbsp;&nbsp;·&nbsp;&nbsp;Tue–Sun, 9 am – 7 pm
          </p>
        </motion.div>
      </div>

      {/* ── Right: Interactive Bride Animation ── */}
      <div className="relative w-full sm:w-1/2 h-[60vh] lg:h-auto overflow-hidden bg-white shrink-0 cursor-crosshair group">
        <motion.div
          className="absolute inset-[-8%] bg-contain bg-center origin-center"
          style={{
            backgroundImage: "url('/h-p1.webp')",
            x: imageX,
            y: imageY,
            scale: 1.05
          }}
        />
        
        {/* Overlay to blend image into the light container smoothly */}
        <div className="absolute inset-0 bg-white/10 group-hover:bg-white/0 transition-colors duration-700 pointer-events-none" />
        <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-bonitha-alabaster via-bonitha-alabaster/30 to-transparent pointer-events-none" />
        
        {/* Silk-weave grain */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg,#160D06 0px,#160D06 1px,transparent 1px,transparent 9px)",
          }}
        />
      </div>
    </section>
  );
}
