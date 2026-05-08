"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Navbar }     from "../../components/Navbar";
import { Footer }     from "../../components/Footer";
import { BookingCTA } from "../../components/BookingCTA";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Testimonials ───────────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    quote: "Bonitha didn't just do my makeup — they read my soul and painted it on my face. Every guest asked who was responsible for my look. I could only smile and say, 'the best in Sri Lanka.'",
    name: "Dilini Perera", role: "Bride · Colombo, 2024", service: "Bridal & Hair Package",
    initial: "D",
  },
  {
    quote: "I've been styled by teams across three continents, from London to Mumbai. Bonitha is in a league entirely of their own. The precision, the intuition, the warmth — I return for every major event.",
    name: "Dinusha Ponnamperuma", role: "Actress · Television", service: "Celebrity Styling",
    initial: "D",
  },
  {
    quote: "Our Kandyan saree draping was so architecturally perfect it stayed immaculate through eight hours of ceremony, dancing, and a seven-course meal. That is not skill. That is artistry.",
    name: "Nishani Fernando", role: "Bride · Kandy, 2024", service: "Saree Draping & Bridal",
    initial: "N",
  },
  {
    quote: "From the first consultation, I knew I was in extraordinary hands. They understood not just what I wanted, but who I am. My engagement look was the most beautiful I have ever felt.",
    name: "Amaya Wickramasinghe", role: "Bride · Galle, 2024", service: "Engagement & Mehndi",
    initial: "A",
  },
  {
    quote: "The mehndi was a masterpiece. Our family in India — where mehndi is an art form — were speechless. They kept asking who had done it. Bonitha has no equal on the island.",
    name: "Priya Seneviratne", role: "Bride · Colombo, 2023", service: "Mehndi Artistry",
    initial: "P",
  },
  {
    quote: "I have worked with stylists in Colombo for fifteen years. No one understands the editorial eye the way Bonitha does. For our magazine shoots, they are the only call I make.",
    name: "Sachini Ayendra", role: "Fashion Editor", service: "Editorial Styling",
    initial: "S",
  },
] as const;

/* ─── Press ──────────────────────────────────────────────────────── */
const PRESS = [
  { pub: "Vogue India",        headline: "Sri Lanka's Most Coveted Bridal Atelier", year: "2024", type: "Feature" },
  { pub: "Harper's Bazaar",    headline: "The Artisans Behind Sri Lanka's Most Beautiful Brides", year: "2023", type: "Cover Story" },
  { pub: "Elle Sri Lanka",     headline: "Beauty Awards: Salon of the Year", year: "2024", type: "Award" },
  { pub: "Sunday Times LK",    headline: "Where Colombo's Elite Get Ready", year: "2023", type: "Lifestyle" },
  { pub: "Daily FT",           headline: "Luxury Beauty in Sri Lanka: The Bonitha Standard", year: "2022", type: "Business" },
  { pub: "Bridal Asia",        headline: "Top 10 Bridal Salons in South Asia", year: "2024", type: "Ranking" },
] as const;

/* ─── Awards ─────────────────────────────────────────────────────── */
const AWARDS = [
  { year: "2024", title: "Bridal Salon of the Year",     org: "Sri Lanka Beauty & Hair Awards" },
  { year: "2022", title: "Excellence in Haute Coiffure", org: "Asian Beauty Excellence" },
  { year: "2019", title: "Master Artist of the Year",    org: "National Makeup Guild" },
  { year: "2015", title: "Best Celebrity Styling",       org: "Colombo Fashion & Arts" },
  { year: "2005", title: "Heritage Preservation Award",  org: "Cultural Arts Society" },
] as const;

/* ─── Page ───────────────────────────────────────────────────────── */
export default function DeclarationsPage() {
  const [activeTab, setActiveTab] = useState<"voices" | "press" | "awards">("voices");
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(textRef, { once: true, margin: "-5% 0px" });

  return (
    <>
      <Navbar />

      <main style={{ background: "#0D0A06" }}>

        {/* ── HERO ── */}
        <section
          ref={heroRef}
          className="relative overflow-hidden flex items-end"
          style={{ minHeight: "60vh", background: "#0D0A06" }}
          aria-label="Declarations hero"
        >
          {/* Gold grid overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "linear-gradient(rgba(212,175,55,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.03) 1px, transparent 1px)",
            backgroundSize: "80px 80px"
          }} aria-hidden="true" />

          {/* Atmospheric glow */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 60% 50% at 30% 60%, rgba(212,175,55,0.08) 0%, transparent 65%)"
          }} aria-hidden="true" />

          <motion.div
            ref={textRef}
            className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-24 pt-48 md:px-14"
          >
            <motion.div className="flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: EASE }}>
              <div className="h-px w-10" style={{ background: "#D4AF37" }} />
              <p className="font-sans text-[9px] tracking-[0.52em] uppercase" style={{ color: "#D4AF37" }}>
                Salon Bonitha · Declarations
              </p>
            </motion.div>

            <div className="mb-10 overflow-hidden">
              {["THEY SAID", "IT BEST."].map((line, i) => (
                <div key={line} className="overflow-hidden leading-none">
                  <motion.h1
                    className="font-serif font-light"
                    style={{
                      fontSize: "clamp(3.5rem, 9vw, 10rem)",
                      lineHeight: 0.9,
                      letterSpacing: "-0.02em",
                      color: i === 1 ? "#D4AF37" : "#EDE8DC",
                    }}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={inView ? { y: "0%", opacity: 1 } : {}}
                    transition={{ duration: 1.6, ease: EASE_SILK, delay: i * 0.18 + 0.2 }}
                  >
                    {line}
                  </motion.h1>
                </div>
              ))}
            </div>

            <motion.p
              className="font-serif italic font-light max-w-lg text-xl leading-relaxed"
              style={{ color: "rgba(237,232,220,0.45)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            >
              The voices of our brides, the recognition of the industry,
              and the press that found us impossible to ignore.
            </motion.p>
          </motion.div>
        </section>

        {/* ── TABS ── */}
        <div style={{ background: "#1A1610", borderBottom: "1px solid rgba(212,175,55,0.12)" }}>
          <div className="max-w-7xl mx-auto px-8 md:px-14">
            <div className="flex items-center gap-10">
              {(["voices", "press", "awards"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative py-5 font-sans text-[9px] tracking-[0.38em] uppercase transition-colors duration-300"
                  style={{ color: activeTab === tab ? "#D4AF37" : "rgba(237,232,220,0.3)" }}
                >
                  {tab === "voices" ? "Voices" : tab === "press" ? "Press" : "Awards"}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-px"
                      style={{ background: "#D4AF37" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── CONTENT ── */}
        <AnimatePresence mode="wait">
          {activeTab === "voices" && <VoicesTab key="voices" />}
          {activeTab === "press"  && <PressTab  key="press"  />}
          {activeTab === "awards" && <AwardsTab key="awards" />}
        </AnimatePresence>

        <BookingCTA />
      </main>

      <Footer />
    </>
  );
}

/* ─── Voices Tab ──────────────────────────────────────────────────── */
function VoicesTab() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: EASE }}
      style={{ background: "#0D0A06" }}
      className="py-24 lg:py-36"
      aria-label="Client testimonials"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-14">
        {/* Featured large quote */}
        <motion.div
          className="mb-24 max-w-4xl"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE_SILK }}
        >
          <div className="font-serif font-light leading-none mb-6 select-none"
            style={{ fontSize: "6rem", lineHeight: 0.7, color: "rgba(212,175,55,0.2)" }}
            aria-hidden="true">&ldquo;</div>
          <blockquote
            className="font-serif font-light italic leading-relaxed mb-10"
            style={{ fontSize: "clamp(1.4rem, 2.8vw, 2.4rem)", color: "#EDE8DC" }}
          >
            {TESTIMONIALS[0].quote}
          </blockquote>
          <div className="flex items-center gap-5">
            <div className="h-px w-12" style={{ background: "#D4AF37" }} />
            <div>
              <p className="font-sans text-sm font-medium" style={{ color: "#EDE8DC" }}>{TESTIMONIALS[0].name}</p>
              <p className="font-sans text-[9px] tracking-[0.2em] uppercase mt-0.5" style={{ color: "rgba(237,232,220,0.35)" }}>{TESTIMONIALS[0].role}</p>
            </div>
            <div className="ml-auto border px-4 py-2 hidden md:block" style={{ borderColor: "rgba(212,175,55,0.2)" }}>
              <p className="font-sans text-[8px] tracking-[0.25em] uppercase" style={{ color: "rgba(212,175,55,0.5)" }}>{TESTIMONIALS[0].service}</p>
            </div>
          </div>
        </motion.div>

        {/* Grid of remaining */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(212,175,55,0.08)" }}>
          {TESTIMONIALS.slice(1).map((t, i) => (
            <motion.div
              key={t.name}
              className="p-8 flex flex-col"
              style={{ background: "#0D0A06" }}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: EASE }}
            >
              {/* Initial circle */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-serif text-xl font-light mb-6"
                style={{ background: "rgba(212,175,55,0.1)", color: "#D4AF37", border: "1px solid rgba(212,175,55,0.2)" }}
              >
                {t.initial}
              </div>

              <blockquote
                className="font-serif italic font-light leading-relaxed flex-1 mb-8"
                style={{ fontSize: "1.05rem", color: "rgba(237,232,220,0.65)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="border-t pt-5" style={{ borderColor: "rgba(212,175,55,0.1)" }}>
                <p className="font-sans text-sm font-medium" style={{ color: "#EDE8DC" }}>{t.name}</p>
                <p className="font-sans text-[9px] tracking-[0.2em] uppercase mt-1" style={{ color: "rgba(237,232,220,0.3)" }}>{t.role}</p>
                <p className="font-sans text-[9px] tracking-[0.15em] uppercase mt-1" style={{ color: "rgba(212,175,55,0.4)" }}>{t.service}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

/* ─── Press Tab ───────────────────────────────────────────────────── */
function PressTab() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: EASE }}
      style={{ background: "#0D0A06" }}
      className="py-24 lg:py-36"
      aria-label="Press features"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-14">
        <motion.p
          className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase"
          style={{ color: "#D4AF37" }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
        >
          As Seen In
        </motion.p>
        <div className="overflow-hidden mb-20">
          <motion.h2
            className="font-serif font-light"
            style={{ fontSize: "clamp(2rem, 4vw, 4.5rem)", color: "#EDE8DC" }}
            initial={{ y: "100%", opacity: 0 }} animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}
          >
            The press found us<br /><em className="italic" style={{ color: "#D4AF37" }}>impossible to ignore.</em>
          </motion.h2>
        </div>

        <div className="border-t" style={{ borderColor: "rgba(212,175,55,0.12)" }}>
          {PRESS.map((item, i) => (
            <motion.div
              key={item.pub}
              className="group border-b py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-12 transition-colors duration-300 hover:bg-white/[0.02]"
              style={{ borderColor: "rgba(212,175,55,0.12)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: EASE }}
            >
              <div className="md:w-44 shrink-0">
                <p className="font-serif font-light text-xl group-hover:text-bonitha-gold transition-colors duration-400" style={{ color: "rgba(212,175,55,0.6)" }}>
                  {item.pub}
                </p>
                <p className="font-sans text-[9px] tracking-[0.2em] uppercase mt-1" style={{ color: "rgba(237,232,220,0.25)" }}>
                  {item.type} · {item.year}
                </p>
              </div>
              <p className="flex-1 font-serif italic font-light text-lg" style={{ color: "rgba(237,232,220,0.6)" }}>
                &ldquo;{item.headline}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

/* ─── Awards Tab ──────────────────────────────────────────────────── */
function AwardsTab() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: EASE }}
      style={{ background: "#0D0A06" }}
      className="py-24 lg:py-36"
      aria-label="Awards and recognition"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-14">
        <motion.p
          className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase"
          style={{ color: "#D4AF37" }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}
        >
          Recognition
        </motion.p>
        <div className="overflow-hidden mb-20">
          <motion.h2
            className="font-serif font-light"
            style={{ fontSize: "clamp(2rem, 4vw, 4.5rem)", color: "#EDE8DC" }}
            initial={{ y: "100%", opacity: 0 }} animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}
          >
            Our persistence.<br /><em className="italic" style={{ color: "#D4AF37" }}>Our history.</em>
          </motion.h2>
        </div>

        <div className="border-t" style={{ borderColor: "rgba(212,175,55,0.12)" }}>
          {AWARDS.map((award, i) => (
            <motion.div
              key={award.year + award.title}
              className="group border-b py-10 md:py-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-12 transition-colors duration-300 hover:bg-white/[0.02]"
              style={{ borderColor: "rgba(212,175,55,0.12)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: EASE }}
            >
              <div className="md:w-32 shrink-0">
                <span className="font-serif text-3xl font-light transition-colors duration-500 group-hover:text-bonitha-gold"
                  style={{ color: "rgba(212,175,55,0.5)" }}>
                  {award.year}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-2xl font-light transition-colors duration-500 group-hover:text-bonitha-gold"
                  style={{ color: "#EDE8DC" }}>
                  {award.title}
                </h3>
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase mt-2" style={{ color: "rgba(237,232,220,0.35)" }}>
                  {award.org}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}