"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Navbar }     from "../../components/Navbar";
import { Footer }     from "../../components/Footer";
import { BookingCTA } from "../../components/BookingCTA";
import { Marquee }    from "../../components/Marquee";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Extended celebrity portfolio ──────────────────────────────── */
const PORTFOLIO = [
  { name: "Dinusha Ponnamperuma", category: "Film & Television", event: "National Awards 2024",
    gradient: "linear-gradient(155deg,#0A0608 0%,#1A0C12 38%,#2E1520 65%,#0A0608 100%)", accent: "rgba(180,50,80,0.18)" },
  { name: "Sachini Ayendra",      category: "Modelling",         event: "Colombo Fashion Week",
    gradient: "linear-gradient(155deg,#060808 0%,#0C1A18 38%,#152E2A 65%,#060808 100%)", accent: "rgba(50,160,120,0.15)" },
  { name: "Nilmini Fernando",     category: "Media Personality", event: "Broadcast Awards",
    gradient: "linear-gradient(155deg,#080806 0%,#18160A 38%,#2A2410 65%,#080806 100%)", accent: "rgba(212,175,55,0.2)" },
  { name: "Priyanka Samaraweera", category: "Entrepreneur",      event: "Colombo Gala Dinner",
    gradient: "linear-gradient(155deg,#06080A 0%,#0C1218 38%,#141E2E 65%,#06080A 100%)", accent: "rgba(100,130,200,0.15)" },
  { name: "Umayangana Wickrama",  category: "Film Actress",      event: "Dérapage Film Premiere",
    gradient: "linear-gradient(155deg,#0A0606 0%,#1E0C0C 38%,#321515 65%,#0A0606 100%)", accent: "rgba(200,80,60,0.16)" },
  { name: "Ayesha Fasreen",       category: "Television Host",   event: "Prime Time Gala",
    gradient: "linear-gradient(155deg,#070608 0%,#14101A 38%,#221A2E 65%,#070608 100%)", accent: "rgba(140,100,200,0.15)" },
  { name: "Shehara Jayawardena",  category: "Brand Ambassador",  event: "Luxury Lifestyle Awards",
    gradient: "linear-gradient(155deg,#060808 0%,#0A1414 38%,#142020 65%,#060808 100%)", accent: "rgba(60,180,160,0.14)" },
  { name: "Nayanathara Silva",    category: "Social Entrepreneur", event: "Gala for the Arts",
    gradient: "linear-gradient(155deg,#080806 0%,#141208 38%,#201E0C 65%,#080806 100%)", accent: "rgba(212,175,55,0.16)" },
] as const;

const SERVICES = [
  { no: "01", name: "Red Carpet Styling",  desc: "Event-specific looks engineered for camera, flash, and crowd — crafted to command every room you enter." },
  { no: "02", name: "Editorial Makeup",    desc: "Magazine-ready artistry for covers, campaigns, and brand partnerships. We speak the language of fashion directors." },
  { no: "03", name: "Hair Presentation",   desc: "From sleek contemporary architecture to voluminous old-Hollywood — each style is a statement, not an afterthought." },
  { no: "04", name: "Personal Styling",    desc: "A retained relationship. We learn your wardrobe, your calendar, and your public image — then we perfect it." },
] as const;

export default function CelebrityPage() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(textRef, { once: true, margin: "-5% 0px" });

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgScale  = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.5]);
  const textY    = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <>
      <Navbar />

      <main>
        {/* ════════════════════════════════════════════════════
            HERO — full-bleed dark cinematic
        ════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="relative min-h-screen overflow-hidden flex items-end"
          aria-label="Celebrity page hero"
        >
          {/* Parallax background */}
          <motion.div
            className="absolute inset-0"
            style={{ scale: bgScale, opacity: heroOpacity }}
            aria-hidden="true"
          >
            <div className="absolute inset-0" style={{
              background: "linear-gradient(160deg,#060402 0%,#0E0906 25%,#181208 45%,#0E0906 75%,#060402 100%)"
            }} />
            <div className="absolute inset-0" style={{
              backgroundImage:
                "radial-gradient(ellipse 65% 55% at 30% 40%,rgba(212,175,55,0.13) 0%,transparent 65%)," +
                "radial-gradient(ellipse 40% 45% at 75% 65%,rgba(212,175,55,0.07) 0%,transparent 55%)",
            }} />
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage:
                "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)",
            }} />
            <div className="absolute inset-0" style={{
              background: "radial-gradient(ellipse 100% 80% at 50% 50%,transparent 40%,rgba(6,4,2,0.7) 100%)"
            }} />
          </motion.div>

          {/* Content */}
          <motion.div
            ref={textRef}
            className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-24 pt-48 md:px-14"
            style={{ y: textY }}
          >
            <motion.p
              className="mb-6 font-sans text-[9px] tracking-[0.52em] uppercase text-bonitha-gold/70"
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: EASE }}
            >
              Salon Bonitha · Celebrity Clientele
            </motion.p>

            {["WE DRESS", "ICONS."].map((line, i) => (
              <div key={line} className="overflow-hidden leading-none">
                <motion.h1
                  className={`font-serif font-light text-bonitha-silk ${i === 1 ? "italic text-bonitha-gold/85" : ""}`}
                  style={{ fontSize: "clamp(3.5rem, 10vw, 11rem)", lineHeight: 0.9 }}
                  initial={{ y: "108%", opacity: 0 }}
                  animate={inView ? { y: "0%", opacity: 1 } : {}}
                  transition={{ duration: 1.5, ease: EASE_SILK, delay: i * 0.16 + 0.2 }}
                >
                  {line}
                </motion.h1>
              </div>
            ))}

            <motion.div className="mt-10 mb-8 h-px w-20 origin-left bg-bonitha-gold"
              initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.65, ease: EASE }} />

            <motion.p
              className="max-w-sm font-serif italic font-light text-lg leading-relaxed text-bonitha-silk/45 md:text-xl"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
            >
              Sri Lanka&apos;s elite trust one name for every camera,
              every ceremony, every red carpet.
            </motion.p>
          </motion.div>

          {/* Gradient into body */}
          <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
            style={{ background: "linear-gradient(to bottom,transparent,#1A1A1A)" }}
            aria-hidden="true" />
        </section>

        {/* ════════════════════════════════════════════════════
            MARQUEE — dark
        ════════════════════════════════════════════════════ */}
        <Marquee theme="dark" />

        {/* ════════════════════════════════════════════════════
            EXTENDED PORTFOLIO GRID
        ════════════════════════════════════════════════════ */}
        <section className="bg-bonitha-charcoal py-32 lg:py-48" aria-label="Celebrity portfolio">
          <div className="mx-auto max-w-7xl px-8 md:px-14">
            <GridHeader />
            <div className="mt-16 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
              {PORTFOLIO.map((p, i) => (
                <CelebrityCard key={p.name} person={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            CELEBRITY SERVICES
        ════════════════════════════════════════════════════ */}
        <section className="bg-bonitha-alabaster py-32 lg:py-44" aria-label="Celebrity services">
          <div className="mx-auto max-w-7xl px-8 md:px-14">
            <ServicesHeader />
            <div className="mt-16 grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-4 bg-bonitha-charcoal/8">
              {SERVICES.map((s, i) => (
                <div key={s.no} className="bg-bonitha-alabaster">
                  <CelebServiceCard s={s} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            PULL QUOTE
        ════════════════════════════════════════════════════ */}
        <QuoteSection />

        {/* ════════════════════════════════════════════════════
            BOOKING CTA
        ════════════════════════════════════════════════════ */}
        <BookingCTA />
      </main>

      <Footer />
    </>
  );
}

/* ─── Sub-components ────────────────────────────────────────────── */

function GridHeader() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <div ref={ref} className="flex flex-col md:flex-row md:items-end md:justify-between">
      <div>
        <motion.p className="mb-4 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}>
          The Roster
        </motion.p>
        <div className="overflow-hidden">
          <motion.h2 className="font-serif font-light text-bonitha-silk" style={{ fontSize: "clamp(2rem,4vw,4.5rem)" }}
            initial={{ y: "100%", opacity: 0 }} animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            Dressed by Bonitha
          </motion.h2>
        </div>
      </div>
      <motion.p className="mt-6 max-w-xs font-sans text-[12px] leading-relaxed text-bonitha-silk/30 md:mt-0 md:text-right"
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
        A confidential relationship with Sri Lanka&apos;s most visible women.
      </motion.p>
    </div>
  );
}

function CelebrityCard({ person, index }: { person: typeof PORTFOLIO[number]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  return (
    <motion.div ref={ref} className="group relative aspect-[3/4] overflow-hidden"
      initial={{ opacity: 0, y: 44, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.0, ease: EASE, delay: index * 0.09 }}>
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]"
           style={{ background: person.gradient }} />
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(ellipse 55% 60% at 40% 38%,${person.accent} 0%,transparent 60%)` }} />
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)" }} />
      <div className="absolute inset-x-0 bottom-0 h-3/4" style={{
        background: "linear-gradient(to top,rgba(6,4,2,0.92) 0%,transparent 100%)" }} />
      <div className="absolute inset-x-0 top-0 h-px scale-x-0 bg-bonitha-gold origin-left transition-transform duration-700 group-hover:scale-x-100" />
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 translate-y-1.5 transition-transform duration-500 group-hover:translate-y-0">
        <p className="mb-1 font-sans text-[7.5px] tracking-[0.4em] uppercase text-bonitha-gold/65">{person.event}</p>
        <h3 className="font-serif text-base font-light leading-snug text-white">{person.name}</h3>
        <div className="overflow-hidden">
          <p className="mt-1 font-sans text-[9px] text-white/35 translate-y-4 opacity-0 transition-all duration-400 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
            {person.category}
          </p>
        </div>
        <div className="mt-3 h-px w-0 bg-bonitha-gold transition-all duration-700 delay-100 group-hover:w-6" />
      </div>
    </motion.div>
  );
}

function ServicesHeader() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  return (
    <div ref={ref}>
      <motion.p className="mb-4 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}>
        Our Offering
      </motion.p>
      <div className="overflow-hidden">
        <motion.h2 className="font-serif font-light text-bonitha-charcoal" style={{ fontSize: "clamp(2rem,4vw,4.2rem)" }}
          initial={{ y: "100%", opacity: 0 }} animate={inView ? { y: "0%", opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
          For the woman who is always watched.
        </motion.h2>
      </div>
    </div>
  );
}

function CelebServiceCard({ s, index }: { s: typeof SERVICES[number]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div ref={ref} className="group relative flex flex-col p-8 border border-transparent hover:border-bonitha-gold/40 transition-colors duration-500"
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.1 }}>
      <div className="absolute left-0 top-0 h-0 w-px bg-bonitha-gold transition-all duration-500 group-hover:h-12" />
      <div className="absolute left-0 top-0 h-px w-0 bg-bonitha-gold transition-all duration-500 group-hover:w-12" />
      <p className="mb-5 font-serif font-light text-bonitha-charcoal/12 group-hover:text-bonitha-gold/35 transition-colors duration-400"
         style={{ fontSize: "3rem" }}>{s.no}</p>
      <div className="mb-4 h-px w-8 origin-left scale-x-0 bg-bonitha-gold transition-transform duration-500 group-hover:scale-x-100" />
      <h3 className="mb-4 font-serif text-xl font-light text-bonitha-charcoal">{s.name}</h3>
      <p className="font-sans text-[12.5px] leading-[1.85] text-bonitha-charcoal/50">{s.desc}</p>
      <p className="mt-5 font-sans text-[9px] tracking-[0.3em] uppercase text-bonitha-gold/0 transition-all duration-400 delay-75 group-hover:text-bonitha-gold">
        Enquire →
      </p>
    </motion.div>
  );
}

function QuoteSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  return (
    <section ref={ref} className="bg-bonitha-charcoal py-32 border-t border-bonitha-silk/8" aria-label="Celebrity quote">
      <div className="mx-auto max-w-4xl px-8 text-center md:px-14">
        <motion.div className="mb-8 font-serif font-light leading-none text-bonitha-gold/20 select-none"
          style={{ fontSize: "6rem", lineHeight: 0.7 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          aria-hidden="true">
          &ldquo;
        </motion.div>
        <motion.blockquote
          className="font-serif italic font-light leading-relaxed text-bonitha-silk/55"
          style={{ fontSize: "clamp(1.2rem, 2.5vw, 2rem)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.2, ease: EASE }}>
          I&apos;ve been styled by teams across three continents. Bonitha is in a league entirely
          of their own. The precision, the intuition, the warmth — I return for every major event.
        </motion.blockquote>
        <motion.footer className="mt-10 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}>
          <div className="h-px w-12 bg-bonitha-gold/40" />
          <cite className="font-sans text-[9.5px] not-italic tracking-[0.3em] uppercase text-bonitha-gold/50">
            Dinusha Ponnamperuma — Actress · Television
          </cite>
        </motion.footer>
      </div>
    </section>
  );
}
