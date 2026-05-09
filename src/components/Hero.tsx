"use client";

import { useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  type Variants,
} from "framer-motion";

/* ─── Easing curves ──────────────────────────────────────────────── */
const EASE_SILK     = [0.22, 1, 0.36, 1]              as const;
const EASE_STANDARD = [0.25, 0.46, 0.45, 0.94]        as const;

/* ─── Variants ───────────────────────────────────────────────────── */
const curtainVariants: Variants = {
  hidden:  { y: "108%", opacity: 0 },
  visible: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 1.5, ease: EASE_SILK, delay: i * 0.18 + 0.2 },
  }),
};

const fadeUpVariants: Variants = {
  hidden:  { opacity: 0, y: 26 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: EASE_STANDARD, delay: i * 0.12 + 0.85 },
  }),
};

/* ─── Magnetic CTA button ────────────────────────────────────────── */
function MagneticButton({
  href, children, variant = "primary",
}: {
  href: string; children: React.ReactNode; variant?: "primary" | "ghost";
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const track = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current!;
    const r  = el.getBoundingClientRect();
    el.style.transition = "transform 0.08s linear";
    el.style.transform  = `translate(${(e.clientX - r.left - r.width  / 2) * 0.28}px, ${(e.clientY - r.top  - r.height / 2) * 0.28}px)`;
  };
  const release = () => {
    const el = ref.current!;
    el.style.transition = "transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94)";
    el.style.transform  = "translate(0,0)";
  };

  const base    = "inline-block font-sans text-[10.5px] tracking-[0.28em] uppercase py-4 px-8 select-none";
  const primary = "bg-bonitha-charcoal text-bonitha-silk hover:bg-bonitha-gold hover:text-bonitha-charcoal transition-colors duration-300";
  const ghost   = "border border-bonitha-charcoal/45 text-bonitha-charcoal hover:border-bonitha-gold hover:text-bonitha-gold transition-colors duration-300";

  return (
    <Link
      ref={ref}
      href={href}
      className={`${base} ${variant === "primary" ? primary : ghost}`}
      onMouseMove={track}
      onMouseLeave={release}
      style={{ willChange: "transform" }}
    >
      {children}
    </Link>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────── */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(textRef, { once: true, margin: "-5% 0px" });
  const isHeroVisible = useInView(heroRef);

  /* Pause video when scrolled out of view to drastically improve performance */
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!videoRef.current) return;
    if (isHeroVisible) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isHeroVisible]);

  /* Cursor spotlight — direct DOM mutation, zero re-renders */
  const spotlightRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!spotlightRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    spotlightRef.current.style.backgroundImage =
      `radial-gradient(ellipse 38% 38% at ${x}% ${y}%, rgba(212,175,55,0.22) 0%, transparent 60%)`;
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  /* Right-panel parallax */
  const videoScale    = useTransform(scrollYProgress, [0, 1], [1,    1.14]);
  const videoOpacity  = useTransform(scrollYProgress, [0, 0.8], [1,  0.4]);
  /* Left-panel subtle drift */
  const textParallax  = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen overflow-hidden bg-bonitha-alabaster"
      aria-label="Hero"
    >
      {/* ══════════════════════════════════════════════════════════
          LEFT PANEL  55 % — all text content
      ══════════════════════════════════════════════════════════ */}
      <motion.div
        ref={textRef}
        className="relative z-10 flex w-full flex-col justify-center overflow-hidden
                   bg-bonitha-alabaster
                   px-8 pb-24 pt-36
                   md:px-14
                   lg:w-[55%] lg:px-20
                   xl:px-28"
        style={{ y: textParallax, willChange: "transform" }}
      >
        {/* ── Editorial Background Accents ── */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          {/* Subtle paper/silk texture */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg,#160D06 0px,#160D06 1px,transparent 1px,transparent 8px)," +
                "repeating-linear-gradient(-45deg,#160D06 0px,#160D06 1px,transparent 1px,transparent 8px)",
            }}
          />

          {/* Oversized background monogram watermark */}
          <motion.div
            className="absolute top-1/2 left-[-4%]"
            initial={{ opacity: 0, scale: 0.95, y: "-50%" }}
            animate={inView ? { opacity: 0.08, scale: 1, y: "-50%" } : {}}
            transition={{ duration: 2.5, delay: 0.2, ease: EASE_SILK }}
          >
            <span
              className="font-serif font-light text-bonitha-charcoal"
              style={{ fontSize: "65vh", lineHeight: 0.8 }}
            >
              B
            </span>
          </motion.div>

          {/* Elegant corner framing lines */}
          <motion.div className="absolute top-12 left-12 hidden h-24 w-px origin-top bg-bonitha-charcoal/10 md:block" initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}} transition={{ duration: 1.5, delay: 0.5, ease: EASE_SILK }} />
          <motion.div className="absolute top-12 left-12 hidden h-px w-24 origin-left bg-bonitha-charcoal/10 md:block" initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 1.5, delay: 0.5, ease: EASE_SILK }} />
          <motion.div className="absolute bottom-12 left-12 hidden h-24 w-px origin-bottom bg-bonitha-charcoal/10 md:block" initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}} transition={{ duration: 1.5, delay: 0.5, ease: EASE_SILK }} />
          <motion.div className="absolute bottom-12 left-12 hidden h-px w-24 origin-left bg-bonitha-charcoal/10 md:block" initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 1.5, delay: 0.5, ease: EASE_SILK }} />
        </div>

        {/* ── Main Text Content ── */}
        <div className="relative z-10">
        {/* Eyebrow */}
        <motion.p
          className="mb-10 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
          custom={0} variants={fadeUpVariants}
          initial="hidden" animate={inView ? "visible" : "hidden"}
        >
          Sri Lanka&apos;s Premier Bridal Atelier
        </motion.p>

        {/* ── Curtain-reveal headline ── */}
        <div className="relative mb-12">
          {/* ── Curved Golden Line ── */}
          <svg
            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="hero-gold-curve" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                <stop offset="40%" stopColor="#D4AF37" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M -10,10 C 30,110 70,-10 110,90"
              fill="none"
              stroke="url(#hero-gold-curve)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 2.5, ease: EASE_SILK, delay: 0.8 }}
            />
          </svg>

          {["SALON", "BONITHA"].map((word, i) => (
            <div key={word} className="relative overflow-hidden pb-2">
              <motion.h1
                className="font-serif font-light leading-[1.05] tracking-[-0.02em] text-bonitha-charcoal"
                /* clamp keeps text inside the 55 % column at all viewport sizes */
                style={{ fontSize: "clamp(3rem, 7.5vw, 8.5rem)" }}
                custom={i} variants={curtainVariants}
                initial="hidden" animate={inView ? "visible" : "hidden"}
              >
                {word}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Gold rule */}
        <motion.div
          className="mb-10 h-px w-20 origin-left bg-bonitha-gold"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.3, delay: 0.75, ease: EASE_STANDARD }}
        />

        {/* Tagline */}
        <motion.p
          className="mb-12 max-w-sm font-sans text-xs uppercase tracking-[0.2em] font-light leading-relaxed text-bonitha-charcoal/60 md:text-sm"
          custom={0} variants={fadeUpVariants}
          initial="hidden" animate={inView ? "visible" : "hidden"}
        >
          Where every bride becomes legendary
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap items-center gap-4"
          custom={1} variants={fadeUpVariants}
          initial="hidden" animate={inView ? "visible" : "hidden"}
        >
          <MagneticButton href="/booking"     variant="primary">Book Consultation</MagneticButton>
          <MagneticButton href="/collection"  variant="ghost">View Collections</MagneticButton>
        </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-10 left-8 z-10 flex items-center gap-3 md:left-14 lg:left-20 xl:left-28"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          aria-hidden="true"
        >
          <motion.span
            className="block h-10 w-px origin-top bg-bonitha-charcoal/20"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="font-sans text-[8px] tracking-[0.38em] uppercase text-bonitha-charcoal/30">
            Scroll
          </span>
        </motion.div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════
          RIGHT PANEL — cinematic video / visual
          Fades in seamlessly behind the text using a CSS mask
      ══════════════════════════════════════════════════════════ */}
      <div
        className="absolute top-0 left-[48%] right-0 z-0 hidden h-full overflow-hidden lg:block transform-gpu"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 25%, black 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 25%, black 100%)",
          willChange: "mask-image, transform",
        }}
        aria-hidden="true"
        onMouseMove={handleMouseMove}
      >
        {/* Parallax wrapper */}
        <motion.div
          className="absolute inset-0 h-full w-full"
          style={{ scale: videoScale, opacity: videoOpacity, willChange: "transform, opacity" }}
        >
          {/* ── Atmospheric gradient — always visible as fallback ── */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg,#0D0A06 0%,#1B1208 30%,#261A0D 55%,#0D0A06 100%)",
            }}
          />

          {/* ── Video element ─────────────────────────────────────
               Drop your video files into /public/video/ and
               uncomment the <source> tags below.
               The gradient above stays visible as poster.
          ──────────────────────────────────────────────────── */}
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="metadata"
          >
            {/* <source src="/video/hero.mp4"  type="video/mp4" /> */}
            <source src="/wed-vid.webm" type="video/webm" />
          </video>

          {/* ── Gold-dust radial shimmer ── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 55% 55% at 38% 40%, rgba(212,175,55,0.16) 0%, transparent 70%)," +
                "radial-gradient(ellipse 35% 50% at 70% 65%, rgba(212,175,55,0.08) 0%, transparent 60%)",
            }}
          />

          {/* ── Cursor spotlight — DOM-mutated via ref, no re-renders ── */}
          <div
            ref={spotlightRef}
            className="absolute inset-0 pointer-events-none"
          />

          {/* ── Silk-weave texture ── */}
          <div
            className="absolute inset-0 opacity-[0.032] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)," +
                "repeating-linear-gradient(-45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)",
            }}
          />

          {/* ── Vignette ── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 90% 90% at 55% 50%,transparent 35%,rgba(13,10,6,0.65) 100%)",
            }}
          />
        </motion.div>

        {/* Floating monogram */}
        <motion.div
          className="absolute bottom-14 right-10 z-20 flex flex-col items-end gap-2"
          initial={{ opacity: 0, x: 18 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
          transition={{ duration: 1.1, delay: 1.6, ease: EASE_STANDARD }}
        >
          <div className="h-16 w-px self-center bg-bonitha-gold/30" />
          <p className="font-sans text-[8px] tracking-[0.48em] uppercase text-bonitha-gold/45">
            Est.&nbsp;MCM
          </p>
          <p
            className="font-serif font-light tracking-widest text-bonitha-gold/70"
            style={{ fontSize: "3.25rem", lineHeight: 1 }}
          >
            SB
          </p>
        </motion.div>

        {/* Vertical editorial label */}
        <motion.p
          className="absolute right-8 top-40 z-20 font-sans text-[7.5px] tracking-[0.42em] uppercase text-bonitha-gold/35"
          style={{ writingMode: "vertical-rl" }}
          initial={{ opacity: 0, y: -14 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
          transition={{ duration: 1, delay: 1.9, ease: EASE_STANDARD }}
        >
          Artistry · Legacy · Grace
        </motion.p>
      </div>

      {/* Mobile dark accent — bottom-right corner only */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background: "linear-gradient(140deg,transparent 65%,rgba(13,10,6,0.1) 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
