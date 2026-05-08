/* eslint-disable react/no-unescaped-entities */
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Navbar }      from "../../components/Navbar";
import { Footer }      from "../../components/Footer";
import { Testimonials } from "../../components/Testimonials";
import { FlowerAccent } from "../../components/FlowerAccent";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Bridal services ─────────────────────────────────────────────── */
const BRIDAL_SERVICES = [
  {
    no: "01", name: "The Consultation",
    desc: "An intimate one-hour conversation where we learn you — your heritage, your vision, your silhouette. No two brides are alike, and our process begins with deeply understanding who you are.",
    icon: "◇",
  },
  {
    no: "02", name: "The Trial Session",
    desc: "A full dress rehearsal for your face. We perfect every element — skin, eye, lip, brow — experimenting until the reflection matches the dream you have carried.",
    icon: "✦",
  },
  {
    no: "03", name: "The Wedding Day",
    desc: "Our senior artists arrive at your door. Your morning is serene, unhurried, extraordinary. We work in silence or in laughter — whatever your spirit needs.",
    icon: "◈",
  },
  {
    no: "04", name: "The After Care",
    desc: "A curated kit of touch-up essentials, personalised for your skin and look. Because a Bonitha bride stays luminous from vows to the last dance.",
    icon: "◉",
  },
] as const;

/* ─── Portfolio ──────────────────────────────────────────────────── */
const PORTFOLIO = [
  {
    label: "Kandyan Bridal",
    sub: "Traditional Sri Lankan",
    img: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#C4A882 0%,#8B6347 45%,#5C3D24 100%)",
  },
  {
    label: "Contemporary Bride",
    sub: "Modern Elegance",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#D4C4B0 0%,#A8907A 45%,#7A6050 100%)",
  },
  {
    label: "Traditional Osariya",
    sub: "Heritage Draping",
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#8B2550 0%,#C4365A 45%,#D4AF37 100%)",
  },
  {
    label: "Destination Wedding",
    sub: "Wanderlust Ceremony",
    img: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#1A1A2E 0%,#2E2E4A 45%,#4A4A6A 100%)",
  },
  {
    label: "Engagement Look",
    sub: "The Promise",
    img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#E8D5C4 0%,#C4A882 45%,#A08060 100%)",
  },
  {
    label: "Civil Ceremony",
    sub: "Intimate Union",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#2C2520 0%,#4A3530 45%,#6A5040 100%)",
  },
] as const;

/* ─── Stats ───────────────────────────────────────────────────────── */
const STATS = [
  { value: "800+", label: "Brides Adorned" },
  { value: "12", label: "Years of Artistry" },
  { value: "18", label: "Senior Artists" },
  { value: "100%", label: "Bespoke Approach" },
] as const;

/* ─── Why Bonitha ─────────────────────────────────────────────────── */
const WHY = [
  {
    heading: "Heritage Meets Modernity",
    body: "We honour the deep traditions of Sri Lankan bridal art while weaving in contemporary techniques — creating looks that feel timeless, never dated.",
  },
  {
    heading: "Only Senior Artists",
    body: "Your wedding day is not the day for junior hands. Every Bonitha bridal appointment is led by our senior-level team.",
  },
  {
    heading: "Skin-First Philosophy",
    body: "We prepare, protect, and prime — working with your skin rather than over it. Your radiance comes from within; we simply illuminate it.",
  },
] as const;

/* ─── Packages ─────────────────────────────────────────────────────── */
const PACKAGES = [
  {
    name: "The Essentials",
    includes: ["Bridal Makeup", "Hair Styling", "Touch-up Kit"],
    note: "For the intimate ceremony",
    featured: false,
  },
  {
    name: "The Complete Bonitha",
    includes: ["Bridal Makeup + Trial", "Hair Architecture", "Saree Draping", "Mehndi Design", "Touch-up Kit"],
    note: "Our signature full-service experience",
    featured: true,
  },
  {
    name: "The Royal Affair",
    includes: ["Everything in Complete", "Engagement Look", "Pre-wedding Skincare Ritual", "Day-of Companion Artist"],
    note: "For the grand celebration",
    featured: false,
  },
] as const;

/* ════════════════════════════════════════════════════════════════════
   PAGE
════════════════════════════════════════════════════════════════════ */
export default function BridalPage() {
  const heroRef  = useRef<HTMLElement>(null);
  const textRef  = useRef<HTMLDivElement>(null);
  const inView   = useInView(textRef, { once: true, margin: "-5% 0px" });

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroBgY   = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* <Navbar /> */}

      <main className="font-sans" style={{ background: "#F9F6EE" }}>

        {/* ══════════════════════════════════════════════════════
            HERO — full bleed editorial with real photo
        ══════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="relative min-h-screen overflow-hidden flex items-end"
          style={{ background: "#0D0A06" }}
          aria-label="Bridal page hero"
        >
          {/* Real hero image with parallax */}
          <motion.div
            className="absolute inset-0 z-0"
            style={{ y: heroBgY, scale: heroScale }}
            aria-hidden="true"
          >
            <img
              src="https://images.unsplash.com/photo-1595956553066-524e6c1b48a1?q=90&w=2400&auto=format&fit=crop"
              alt="Bridal portrait — Salon Bonitha"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {/* Cinematic gradient layers */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(13,10,6,0.15) 0%, rgba(13,10,6,0.05) 30%, rgba(13,10,6,0.55) 70%, rgba(13,10,6,0.92) 100%)" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(13,10,6,0.35) 0%, transparent 60%)" }} />
          </motion.div>

          {/* Subtle grid overlay */}
          <div className="absolute inset-0 pointer-events-none z-[1]" style={{
            backgroundImage: "linear-gradient(rgba(212,175,55,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.03) 1px, transparent 1px)",
            backgroundSize: "80px 80px"
          }} aria-hidden="true" />

          {/* Floating tag — top right */}
          <motion.div
            className="absolute top-10 right-10 z-20 text-right"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 1.8, ease: EASE }}
          >
            <p className="font-serif italic text-white/30 text-sm tracking-wide">Est. 2012</p>
            <p className="font-sans text-[8px] tracking-[0.4em] uppercase text-white/20 mt-1">Colombo · Sri Lanka</p>
          </motion.div>

          {/* Vertical brand text */}
          <motion.div
            className="absolute right-10 top-1/2 -translate-y-1/2 z-20 hidden lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2 }}
          >
            <p
              className="font-sans text-[8px] tracking-[0.55em] uppercase text-white/20"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Salon Bonitha · Bridal Atelier · 2024
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            style={{ opacity: heroOpacity }}
          >
            <p className="font-sans text-[7px] tracking-[0.5em] uppercase text-white/30">Scroll</p>
            <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
          </motion.div>

          {/* Hero text */}
          <motion.div
            ref={textRef}
            className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-24 pt-48 md:px-14"
          >
            {/* Eyebrow */}
            <motion.div
              className="flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: EASE }}
            >
              <div className="h-px w-10" style={{ background: "#D4AF37" }} />
              <p className="font-sans text-[9px] tracking-[0.52em] uppercase" style={{ color: "#D4AF37" }}>
                Salon Bonitha · Bridal Atelier
              </p>
            </motion.div>

            {/* Headline */}
            <div className="mb-10 overflow-hidden">
              {["YOUR MOST", "BEAUTIFUL", "DAY."].map((line, i) => (
                <div key={line} className="overflow-hidden leading-none">
                  <motion.h1
                    className="font-serif font-light text-white"
                    style={{ fontSize: "clamp(3.5rem, 9vw, 10.5rem)", lineHeight: 0.9, letterSpacing: "-0.02em" }}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={inView ? { y: "0%", opacity: 1 } : {}}
                    transition={{ duration: 1.6, ease: EASE_SILK, delay: i * 0.18 + 0.2 }}
                  >
                    {i === 2 ? (
                      <span>
                        BEAUTIFUL{" "}
                        <em className="font-serif font-light italic" style={{ color: "#D4AF37" }}>DAY.</em>
                      </span>
                    ) : line}
                  </motion.h1>
                </div>
              ))}
            </div>

            <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16">
              <motion.p
                className="max-w-md font-serif italic font-light text-lg leading-relaxed text-white/50 md:text-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 1, ease: EASE }}
              >
                From your first consultation to the final vow, every moment
                is held with the precision and tenderness it deserves.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
              >
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-4 font-sans text-[9px] tracking-[0.38em] uppercase text-white/70 hover:text-white transition-colors duration-300"
                >
                  <span className="w-8 h-px transition-all duration-500 group-hover:w-14" style={{ background: "#D4AF37" }} />
                  Begin Your Journey
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════════
            STATS BAR
        ══════════════════════════════════════════════════════ */}
        <StatsBar />

        {/* ══════════════════════════════════════════════════════
            EDITORIAL INTRO — two-column with portrait
        ══════════════════════════════════════════════════════ */}
        <EditorialIntro />

        {/* ══════════════════════════════════════════════════════
            WHY BONITHA — editorial strip
        ══════════════════════════════════════════════════════ */}
        <WhyBonitha />

        {/* ══════════════════════════════════════════════════════
            THE BONITHA BRIDAL JOURNEY
        ══════════════════════════════════════════════════════ */}
        <BridalJourney />

        {/* ══════════════════════════════════════════════════════
            PORTFOLIO GRID
        ══════════════════════════════════════════════════════ */}
        <PortfolioGrid />

        {/* ══════════════════════════════════════════════════════
            ATMOSPHERE QUOTE
        ══════════════════════════════════════════════════════ */}
        <QuoteSection />

        {/* ══════════════════════════════════════════════════════
            PACKAGES
        ══════════════════════════════════════════════════════ */}
        <PackagesSection />

        {/* ══════════════════════════════════════════════════════
            BOOKING CTA
        ══════════════════════════════════════════════════════ */}
        <BookingCTA />

        {/* <Testimonials /> */}
        {/* <Footer /> */}
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400&display=swap');
        
        body { font-family: 'Jost', sans-serif; }
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-sans  { font-family: 'Jost', sans-serif; }

        :root {
          --gold: #D4AF37;
          --charcoal: #1A1610;
          --ivory: #F9F6EE;
          --alabaster: #F2EDE4;
          --silk: #EDE8DC;
        }

        ::selection { background: #D4AF3740; }
      `}</style>
    </>
  );
}

/* ─── STATS BAR ───────────────────────────────────────────────────── */
function StatsBar() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <div ref={ref} style={{ background: "#1A1610" }}>
      <div className="max-w-7xl mx-auto px-8 md:px-14">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0" style={{ borderColor: "rgba(212,175,55,0.12)" }}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="flex flex-col items-center justify-center py-12 px-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              <span
                className="font-serif font-light mb-2"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#D4AF37", lineHeight: 1 }}
              >
                {s.value}
              </span>
              <span className="font-sans text-[9px] tracking-[0.35em] uppercase" style={{ color: "rgba(237,232,220,0.35)" }}>
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── EDITORIAL INTRO ─────────────────────────────────────────────── */
function EditorialIntro() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section style={{ background: "#F9F6EE" }} className="py-32 lg:py-44" aria-label="About bridal atelier">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — image pair */}
          <div className="relative">
            <motion.div
              className="relative z-10 overflow-hidden"
              style={{ aspectRatio: "4/5" }}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, ease: EASE_SILK }}
            >
              <img
                src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=1000&auto=format&fit=crop"
                alt="Bonitha bridal artist at work"
                className="w-full h-full object-cover"
              />
              {/* Gold-frame accent */}
              <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.2)" }} />
            </motion.div>

            {/* Floating second image */}
            <motion.div
              className="absolute -bottom-10 -right-6 lg:-right-12 z-20 overflow-hidden shadow-2xl"
              style={{ width: "45%", aspectRatio: "3/4" }}
              initial={{ opacity: 0, y: 40, x: 20 }}
              animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: EASE_SILK }}
            >
              <img
                src="https://images.unsplash.com/photo-1607748851687-ba9a10438621?q=80&w=600&auto=format&fit=crop"
                alt="Bride detail — jewellery and hair"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.25)" }} />
            </motion.div>

            {/* Gold accent block */}
            <motion.div
              className="absolute top-8 -left-4 lg:-left-8 z-0"
              style={{ width: 120, height: 160, background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>

          {/* Right — text */}
          <div className="lg:pl-8">
            <motion.p
              className="mb-6 font-sans text-[9px] tracking-[0.52em] uppercase"
              style={{ color: "#D4AF37" }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
            >
              The Atelier
            </motion.p>

            <div className="overflow-hidden mb-8">
              <motion.h2
                className="font-serif font-light"
                style={{ fontSize: "clamp(2.4rem, 4vw, 4.5rem)", color: "#1A1610", lineHeight: 1.05, letterSpacing: "-0.01em" }}
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.3, delay: 0.15, ease: EASE_SILK }}
              >
                Where every bride<br />
                <em className="italic" style={{ color: "#D4AF37" }}>finds herself.</em>
              </motion.h2>
            </div>

            <motion.div
              className="mb-8 h-px w-16"
              style={{ background: "rgba(212,175,55,0.4)" }}
              initial={{ scaleX: 0, originX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />

            <motion.p
              className="font-serif italic font-light text-lg leading-[1.8] mb-6"
              style={{ color: "rgba(26,22,16,0.55)", fontSize: "1.15rem" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.65 }}
            >
              For over a decade, Salon Bonitha has been Sri Lanka's most trusted
              bridal atelier. We do not simply apply makeup — we study you.
              Your bone structure, your culture, your love story.
            </motion.p>

            <motion.p
              className="font-sans text-sm leading-[2]"
              style={{ color: "rgba(26,22,16,0.42)", fontSize: "0.8rem", letterSpacing: "0.02em" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.8 }}
            >
              Every look is constructed from first principles — no templates, no shortcuts.
              We collaborate with you across months, arriving on your wedding morning
              carrying not just tools, but a complete understanding of who you are and who
              you wish to become in that light.
            </motion.p>

            <motion.div
              className="mt-10 flex items-center gap-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-3 font-sans text-[9px] tracking-[0.38em] uppercase"
                style={{ color: "#1A1610" }}
              >
                <span
                  className="h-px transition-all duration-500 group-hover:w-10"
                  style={{ width: 24, background: "#D4AF37" }}
                />
                Meet Our Artists
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── WHY BONITHA ─────────────────────────────────────────────────── */
function WhyBonitha() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section style={{ background: "#F2EDE4" }} className="py-28 lg:py-36" aria-label="Why Bonitha">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-14">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <motion.p
              className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase"
              style={{ color: "#D4AF37" }}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
            >
              The Difference
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2
                className="font-serif font-light"
                style={{ fontSize: "clamp(2.2rem,3.5vw,3.8rem)", color: "#1A1610", lineHeight: 1.1 }}
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}
              >
                Why brides<br />
                <em className="italic">choose</em> us.
              </motion.h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "rgba(212,175,55,0.12)" }}>
            {WHY.map((item, i) => (
              <motion.div
                key={item.heading}
                className="p-8 group"
                style={{ background: "#F2EDE4" }}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: EASE }}
              >
                <div
                  className="mb-6 text-2xl font-light"
                  style={{ color: "rgba(212,175,55,0.4)", fontFamily: "serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className="font-serif font-light mb-4"
                  style={{ fontSize: "1.25rem", color: "#1A1610" }}
                >
                  {item.heading}
                </h3>
                <div className="mb-4 h-px w-6 transition-all duration-500 group-hover:w-10" style={{ background: "#D4AF37" }} />
                <p className="font-sans text-[12.5px] leading-[1.9]" style={{ color: "rgba(26,22,16,0.48)" }}>
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── BRIDAL JOURNEY ──────────────────────────────────────────────── */
function BridalJourney() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section style={{ background: "#F9F6EE" }} className="py-32 lg:py-48" aria-label="Bridal journey">
      <div className="mx-auto max-w-7xl px-8 md:px-14">
        <div ref={ref}>
          <motion.p
            className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase"
            style={{ color: "#D4AF37" }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            The Experience
          </motion.p>
          <div className="overflow-hidden mb-20">
            <motion.h2
              className="font-serif font-light"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 4.8rem)", color: "#1A1610" }}
              initial={{ y: "100%", opacity: 0 }}
              animate={inView ? { y: "0%", opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}
            >
              The Bonitha Bridal Journey
            </motion.h2>
          </div>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <motion.div
            className="absolute top-14 left-0 right-0 h-px hidden lg:block"
            style={{ background: "rgba(212,175,55,0.18)", originX: 0 }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.5, ease: EASE }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(212,175,55,0.08)" }}>
            {BRIDAL_SERVICES.map((s, i) => (
              <motion.div
                key={s.no}
                className="group relative flex flex-col p-8 lg:p-10 cursor-default"
                style={{ background: "#F9F6EE" }}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 + 0.2 }}
              >
                {/* Corner accent */}
                <div className="absolute left-0 top-0 h-0 w-px transition-all duration-500 group-hover:h-12" style={{ background: "#D4AF37" }} />
                <div className="absolute left-0 top-0 h-px w-0 transition-all duration-500 group-hover:w-12" style={{ background: "#D4AF37" }} />

                {/* Number */}
                <div className="flex items-start justify-between mb-6">
                  <p
                    className="font-serif font-light transition-colors duration-400"
                    style={{ fontSize: "3.5rem", lineHeight: 1, color: "rgba(26,22,16,0.06)" }}
                  >
                    {s.no}
                  </p>
                  <span className="text-xl transition-all duration-300 group-hover:scale-110" style={{ color: "rgba(212,175,55,0.3)" }}>
                    {s.icon}
                  </span>
                </div>

                <div className="mb-5 h-px w-8 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: "#D4AF37" }} />

                <h3 className="font-serif text-xl font-light mb-4" style={{ color: "#1A1610" }}>{s.name}</h3>
                <p className="font-sans text-[12.5px] leading-[1.9]" style={{ color: "rgba(26,22,16,0.48)", fontSize: "0.78rem" }}>
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── PORTFOLIO GRID ─────────────────────────────────────────────── */
function PortfolioGrid() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section style={{ background: "#1A1610" }} className="py-32 lg:py-40" aria-label="Bridal portfolio">
      <div className="mx-auto max-w-7xl px-8 md:px-14">
        <div ref={ref}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <motion.p
                className="mb-4 font-sans text-[9px] tracking-[0.48em] uppercase"
                style={{ color: "#D4AF37" }}
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
              >
                Our Brides
              </motion.p>
              <motion.h2
                className="font-serif font-light"
                style={{ fontSize: "clamp(2rem,4vw,4.2rem)", color: "#EDE8DC" }}
                initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.0, delay: 0.1, ease: EASE_SILK }}
              >
                Bridal Collection
              </motion.h2>
            </div>
            <motion.p
              className="font-serif italic font-light text-base max-w-xs mt-4 md:mt-0"
              style={{ color: "rgba(237,232,220,0.3)", lineHeight: 1.7 }}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Every portrait tells<br />a different love story.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {PORTFOLIO.map((item, i) => (
            <motion.div
              key={item.label}
              className="group relative overflow-hidden cursor-pointer"
              style={{ aspectRatio: i === 0 || i === 5 ? "3/4" : "3/4" }}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 1.0, ease: EASE, delay: i * 0.1 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Photo */}
              <div
                className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                style={{ background: item.gradient }}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover opacity-80 mix-blend-overlay"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>

              {/* Gold shimmer overlay on hover */}
              <AnimatePresence>
                {hovered === i && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, transparent 60%)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>

              {/* Texture */}
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
                backgroundImage: "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)"
              }} />

              {/* Bottom gradient */}
              <div className="absolute inset-x-0 bottom-0 h-3/4 pointer-events-none" style={{
                background: "linear-gradient(to top,rgba(13,10,6,0.9) 0%,transparent 100%)"
              }} />

              {/* Label */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                <p className="font-sans text-[8px] tracking-[0.35em] uppercase mb-1.5" style={{ color: "rgba(212,175,55,0.6)" }}>
                  {item.sub}
                </p>
                <p className="font-serif text-base font-light text-white leading-snug">{item.label}</p>
                <div className="mt-3 h-px w-0 transition-all duration-700 delay-75 group-hover:w-8" style={{ background: "#D4AF37" }} />
              </div>

              {/* Index */}
              <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-serif font-light text-xs" style={{ color: "rgba(212,175,55,0.5)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── QUOTE SECTION ───────────────────────────────────────────────── */
function QuoteSection() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });

  return (
    <section className="relative overflow-hidden py-40" aria-label="Bonitha philosophy">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=2000&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0" style={{ background: "rgba(13,10,6,0.82)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(13,10,6,0.5) 0%, transparent 50%, rgba(13,10,6,0.5) 100%)" }} />
      </div>

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-8 md:px-14 text-center">
        <motion.div
          className="mb-8 mx-auto"
          style={{ width: 1, height: 60, background: "linear-gradient(to bottom, transparent, rgba(212,175,55,0.5))" }}
          initial={{ scaleY: 0, originY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1, ease: EASE }}
        />

        <motion.p
          className="font-serif italic font-light mb-6"
          style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", color: "#EDE8DC", lineHeight: 1.3, letterSpacing: "-0.01em" }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE_SILK }}
        >
          "Beauty is not applied.<br />It is <span style={{ color: "#D4AF37" }}>revealed.</span>"
        </motion.p>

        <motion.p
          className="font-sans text-[9px] tracking-[0.45em] uppercase"
          style={{ color: "rgba(212,175,55,0.45)" }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          — The Bonitha Philosophy
        </motion.p>

        <motion.div
          className="mt-8 mx-auto"
          style={{ width: 1, height: 60, background: "linear-gradient(to bottom, rgba(212,175,55,0.5), transparent)" }}
          initial={{ scaleY: 0, originY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
        />
      </div>
    </section>
  );
}

/* ─── PACKAGES ────────────────────────────────────────────────────── */
function PackagesSection() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });

  return (
    <section style={{ background: "#1A1610" }} className="py-32 lg:py-44" aria-label="Bridal packages">
      <div ref={ref} className="mx-auto max-w-7xl px-8 md:px-14">
        <motion.p className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase" style={{ color: "#D4AF37" }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}>
          Bridal Packages
        </motion.p>
        <div className="overflow-hidden mb-16">
          <motion.h2 className="font-serif font-light" style={{ fontSize: "clamp(2rem,4vw,4.2rem)", color: "#EDE8DC" }}
            initial={{ y: "100%", opacity: 0 }} animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}>
            Curated for every bride.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              className="group relative flex flex-col p-10 border transition-all duration-500"
              style={{
                borderColor: pkg.featured ? "rgba(212,175,55,0.5)" : "rgba(237,232,220,0.08)",
                background: pkg.featured ? "rgba(212,175,55,0.04)" : "transparent",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              whileHover={{ borderColor: "rgba(212,175,55,0.35)" }}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-5 py-1 font-sans text-[7.5px] tracking-[0.35em] uppercase whitespace-nowrap"
                  style={{ background: "#D4AF37", color: "#1A1610" }}>
                  Most Popular
                </div>
              )}

              <h3 className="font-serif text-2xl font-light mb-2" style={{ color: "#EDE8DC" }}>{pkg.name}</h3>
              <p className="font-sans text-[9px] tracking-[0.22em] uppercase mb-8" style={{ color: "rgba(212,175,55,0.45)" }}>
                {pkg.note}
              </p>

              <div className="mb-8 h-px" style={{ background: "rgba(237,232,220,0.06)" }} />

              <ul className="mb-10 space-y-4 flex-1">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 text-xs" style={{ color: "rgba(212,175,55,0.55)" }}>✦</span>
                    <span className="font-sans text-[12.5px]" style={{ color: "rgba(237,232,220,0.5)" }}>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/#contact"
                className="group/btn self-start inline-flex items-center gap-3 font-sans text-[9px] tracking-[0.3em] uppercase px-7 py-3.5 border transition-all duration-300"
                style={{
                  borderColor: pkg.featured ? "#D4AF37" : "rgba(237,232,220,0.2)",
                  color: pkg.featured ? "#D4AF37" : "rgba(237,232,220,0.45)",
                }}
              >
                Enquire
                <span className="w-0 h-px transition-all duration-300 group-hover/btn:w-4" style={{ background: "currentColor" }} />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-10 font-sans text-center"
          style={{ fontSize: "0.7rem", color: "rgba(237,232,220,0.22)", letterSpacing: "0.04em" }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}>
          All packages include a private consultation · Pricing available upon enquiry
        </motion.p>
      </div>
    </section>
  );
}

/* ─── BOOKING CTA ─────────────────────────────────────────────────── */
function BookingCTA() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });

  return (
    <section className="relative overflow-hidden py-40" style={{ background: "#F9F6EE" }} aria-label="Book your bridal consultation">
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]" style={{
        backgroundImage: "repeating-linear-gradient(60deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 12px)"
      }} aria-hidden="true" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-8 md:px-14 text-center">
        <motion.p
          className="mb-8 font-sans text-[9px] tracking-[0.52em] uppercase"
          style={{ color: "#D4AF37" }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          Begin Here
        </motion.p>

        <div className="overflow-hidden mb-10">
          <motion.h2
            className="font-serif font-light"
            style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)", color: "#1A1610", lineHeight: 1, letterSpacing: "-0.02em" }}
            initial={{ y: "100%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 1.4, ease: EASE_SILK, delay: 0.1 }}
          >
            Your story begins<br />
            <em className="italic" style={{ color: "#D4AF37" }}>with a conversation.</em>
          </motion.h2>
        </div>

        <motion.p
          className="font-serif italic font-light text-lg mb-12 max-w-lg mx-auto"
          style={{ color: "rgba(26,22,16,0.45)", lineHeight: 1.8 }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          We accept a limited number of brides each season to ensure
          every client receives our complete attention.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-4 font-sans text-[9px] tracking-[0.38em] uppercase px-10 py-4 transition-all duration-300"
            style={{ background: "#1A1610", color: "#EDE8DC" }}
          >
            <span>Book a Consultation</span>
            <span className="w-0 h-px transition-all duration-400 group-hover:w-6" style={{ background: "#D4AF37" }} />
          </Link>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-3 font-sans text-[9px] tracking-[0.38em] uppercase"
            style={{ color: "#1A1610" }}
          >
            <span className="h-px w-5 transition-all duration-300 group-hover:w-8" style={{ background: "#D4AF37" }} />
            View Full Portfolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
}