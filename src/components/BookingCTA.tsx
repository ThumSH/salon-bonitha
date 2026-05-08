"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { FlowerAccent } from "./FlowerAccent";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

export function BookingCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const inView     = useInView(textRef, { once: true, margin: "-12% 0px" });

  /* Subtle parallax on the atmospheric bg */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
      aria-label="Book an appointment"
    >
      {/* ── Atmospheric background ── */}
      <motion.div className="absolute inset-0" style={{ y: bgY }} aria-hidden="true">
        {/* Deep cinematic base */}
        <div
          className="absolute inset-[-8%]"
          style={{
            background:
              "linear-gradient(150deg,#060402 0%,#0D0906 25%,#160D06 45%,#1E1209 65%,#0D0906 85%,#060402 100%)",
          }}
        />
        {/* Centre gold bloom */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 55% at 50% 50%,rgba(212,175,55,0.14) 0%,transparent 65%)," +
              "radial-gradient(ellipse 30% 30% at 50% 52%,rgba(212,175,55,0.08) 0%,transparent 50%)",
          }}
        />
        {/* Silk-weave grain */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)," +
              "repeating-linear-gradient(-45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)",
          }}
        />
        {/* Edge vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 100% at 50% 50%,transparent 45%,rgba(6,4,2,0.7) 100%)",
          }}
        />
      </motion.div>

      {/* Floating floral accent - fills the empty left flank */}
      <FlowerAccent src="/2.svg" className="top-1/2 left-[-10%] w-80 invert md:left-[-5%] md:w-[45rem] -translate-y-1/2" targetOpacity={0.12} />

      {/* ── Content ── */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-8 py-32 text-center md:px-14"
      >
        {/* Eyebrow */}
        <motion.p
          className="mb-10 font-sans text-[9px] tracking-[0.55em] uppercase text-bonitha-gold/60"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          Private Consultations · By Appointment
        </motion.p>

        {/* Display words — individual curtain reveals */}
        <div className="mb-8">
          {["YOUR", "STORY", "BEGINS"].map((word, i) => (
            <div key={word} className="overflow-hidden leading-none">
              <motion.h2
                className="font-serif font-light text-bonitha-silk"
                style={{ fontSize: "clamp(4rem, 11vw, 12rem)", lineHeight: 0.9 }}
                initial={{ y: "108%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: EASE_SILK, delay: i * 0.18 + 0.2 }}
              >
                {word}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* Gold rule */}
        <motion.div
          className="mb-10 h-px w-24 origin-center bg-bonitha-gold"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.85, ease: EASE }}
        />

        {/* Sub-copy */}
        <motion.p
          className="mb-14 max-w-md font-serif italic font-light text-lg leading-relaxed text-bonitha-silk/45 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
        >
          Every extraordinary bride begins with a single conversation.
          Reserve your private consultation today.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
        >
          <Link
            href="mailto:hello@salonbonitha.lk"
            className="group relative inline-block overflow-hidden border border-bonitha-gold/60 px-10 py-4 font-sans text-[10.5px] tracking-[0.3em] uppercase text-bonitha-gold hover:text-bonitha-charcoal transition-colors duration-400"
          >
            {/* Fill bg slides in from left on hover */}
            <span
              className="absolute inset-0 -translate-x-full bg-bonitha-gold transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-x-0"
              aria-hidden="true"
            />
            <span className="relative">Book Private Consultation</span>
          </Link>

          <Link
            href="tel:+94112345678"
            className="inline-block font-sans text-[10.5px] tracking-[0.3em] uppercase text-bonitha-silk/30 hover:text-bonitha-gold transition-colors duration-300"
          >
            +94 11 234 5678
          </Link>
        </motion.div>

        {/* Contact details */}
        <motion.div
          className="mt-20 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5, ease: EASE }}
        >
          <div className="mb-4 h-8 w-px bg-bonitha-gold/30" />
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-bonitha-silk/20">
            Colombo 03, Sri Lanka&nbsp;&nbsp;·&nbsp;&nbsp;Tue–Sun, 9 am – 7 pm
          </p>
        </motion.div>
      </div>
    </section>
  );
}
