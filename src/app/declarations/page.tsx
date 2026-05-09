"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Navbar }     from "../../components/Navbar";
import { Footer }     from "../../components/Footer";
import { BookingCTA } from "../../components/BookingCTA";

const MotionImage = motion(Image);

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Testimonials ───────────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    quote: "Bonitha didn't just do my makeup — they read my soul and painted it on my face. Every guest asked who was responsible for my look. I could only smile and say, 'the best in Sri Lanka.'",
    name: "Dilini Perera", role: "Bride · Colombo, 2024", service: "Bridal & Hair Package",
    image: "p-2.webp",
    span: "md:col-span-2", aspect: "aspect-[16/9] md:aspect-[21/9]",
  },
  {
    quote: "I've been styled by teams across three continents, from London to Mumbai. Bonitha is in a league entirely of their own. The precision, the intuition, the warmth — I return for every major event.",
    name: "Dinusha Ponnamperuma", role: "Actress · Television", service: "Celebrity Styling",
    image: "p-6.webp",
    span: "md:col-span-1", aspect: "aspect-[3/4]",
  },
  {
    quote: "Our Kandyan saree draping was so architecturally perfect it stayed immaculate through eight hours of ceremony, dancing, and a seven-course meal. That is not skill. That is artistry.",
    name: "Nishani Fernando", role: "Bride · Kandy, 2024", service: "Saree Draping & Bridal",
    image: "p-5.webp",
    span: "md:col-span-1", aspect: "aspect-[4/5]",
  },
  {
    quote: "From the first consultation, I knew I was in extraordinary hands. They understood not just what I wanted, but who I am. My engagement look was the most beautiful I have ever felt.",
    name: "Amaya Wickramasinghe", role: "Bride · Galle, 2024", service: "Engagement & Mehndi",
    image: "p-8.webp",
    span: "md:col-span-1", aspect: "aspect-square",
  },
  {
    quote: "The mehndi was a masterpiece. Our family in India — where mehndi is an art form — were speechless. They kept asking who had done it. Bonitha has no equal on the island.",
    name: "Priya Seneviratne", role: "Bride · Colombo, 2023", service: "Mehndi Artistry",
    image: "p-4.webp",
    span: "md:col-span-1", aspect: "aspect-[4/5]",
  },
  {
    quote: "I have worked with stylists in Colombo for fifteen years. No one understands the editorial eye the way Bonitha does. For our magazine shoots, they are the only call I make.",
    name: "Sachini Ayendra", role: "Fashion Editor", service: "Editorial Styling",
    image: "p-7.webp",
    span: "md:col-span-2", aspect: "aspect-[16/9]",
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

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroBgY   = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <>
      <Navbar />

      <main style={{ background: "#F9F6EE" }}>

        {/* ── HERO ── */}
        <section
          ref={heroRef}
          className="relative min-h-[70vh] md:min-h-[85vh] overflow-hidden flex flex-col md:flex-row bg-[#FDFBF7]"
          aria-label="Declarations hero"
        >
          {/* Left Content (50%) */}
          <motion.div
            ref={textRef}
            className="relative z-10 w-full md:w-1/2 flex flex-col justify-center px-8 py-24 pt-40 md:px-14 lg:px-20"
          >
            <motion.div className="flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: EASE }}>
              <div className="h-px w-10" style={{ background: "#C5A059" }} />
              <p className="font-sans text-[9px] tracking-[0.52em] uppercase" style={{ color: "#C5A059" }}>
                Salon Bonitha · Declarations
              </p>
            </motion.div>

            <div className="mb-10 overflow-hidden">
              {["THEY SAID", "IT BEST."].map((line, i) => (
                <div key={line} className="overflow-hidden leading-none">
                  <motion.h1
                    className="font-serif font-light"
                    style={{
                      fontSize: "clamp(3.5rem, 6vw, 6.5rem)",
                      lineHeight: 0.9,
                      letterSpacing: "-0.02em",
                      color: i === 1 ? "#C5A059" : "#2A2A2A",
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
              style={{ color: "#2A2A2A", opacity: 0.8 }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            >
              The voices of our brides, the recognition of the industry,
              and the press that found us impossible to ignore.
            </motion.p>
          </motion.div>

          {/* Right Image (50%) */}
          <div className="relative z-0 w-full md:w-1/2 min-h-[40vh] md:min-h-[85vh] flex items-center justify-center p-8 md:p-12 lg:p-16">
            <motion.div
              className="relative w-full max-w-lg aspect-4/5 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(26,22,16,0.08)] bg-[#2A2A2A]"
              style={{ y: heroBgY }}
              aria-hidden="true"
            >
              <MotionImage
                src="/p-1.webp"
                alt="Declarations — Salon Bonitha"
                fill
                priority
                className="object-cover object-center"
                style={{ scale: heroScale }}
              />
            </motion.div>
          </div>
        </section>

        {/* ── TABS ── */}
        <div style={{ background: "#F9F6EE", borderBottom: "1px solid rgba(26,22,16,0.1)" }}>
          <div className="max-w-7xl mx-auto px-8 md:px-14">
            <div className="flex items-center gap-8 md:gap-12">
              {(["voices", "press", "awards"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative pt-5 pb-4 font-sans text-base md:text-lg font-medium tracking-widest uppercase transition-colors duration-300 ${
                    activeTab === tab ? "text-[#C5A059]" : "text-[#8A8A8A] hover:text-[#2A2A2A]"
                  }`}
                >
                  {tab === "voices" ? "Voices" : tab === "press" ? "Press" : "Awards"}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5"
                      style={{ background: "#C5A059" }}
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
      style={{ background: "#F9F6EE" }}
      className="py-24 lg:py-36"
      aria-label="Client testimonials"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-14">

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              className={`group flex flex-col ${t.span}`}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
            >
              {/* Editorial Image Wrapper */}
              <div className={`relative overflow-hidden w-full ${t.aspect} mb-8 bg-[#F2EDE4]`}>
                <Image
                  src={`/${t.image}`}
                  alt={t.name} 
                  fill
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
                />
                {/* Subtle Image Overlay */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10 pointer-events-none" />
              </div>

              {/* Text Content */}
              <div className="flex-1 flex flex-col justify-between px-2">
                <blockquote
                  className="font-serif italic font-light text-xl leading-relaxed text-[#1A1610] mb-8"
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                
                <div>
                  <div className="h-px w-8 bg-[#C5A059] mb-5" />
                  <p className="font-sans text-sm font-medium text-[#1A1610]">{t.name}</p>
                  <p className="font-sans text-[9px] tracking-[0.2em] uppercase mt-1 text-[#1A1610]/50">{t.role}</p>
                  <p className="font-sans text-[9px] tracking-[0.15em] uppercase mt-1 text-[#C5A059]">{t.service}</p>
                </div>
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
      style={{ background: "#F9F6EE" }}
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
            style={{ fontSize: "clamp(2rem, 4vw, 4.5rem)", color: "#1A1610" }}
            initial={{ y: "100%", opacity: 0 }} animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}
          >
            The press found us<br /><em className="italic" style={{ color: "#D4AF37" }}>impossible to ignore.</em>
          </motion.h2>
        </div>

        <div className="border-t" style={{ borderColor: "rgba(26,22,16,0.1)" }}>
          {PRESS.map((item, i) => (
            <motion.div
              key={item.pub}
              className="group border-b py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-12 transition-colors duration-300 hover:bg-black/2"
              style={{ borderColor: "rgba(26,22,16,0.1)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: EASE }}
            >
              <div className="md:w-44 shrink-0">
                <p className="font-serif font-light text-xl group-hover:text-[#C5A059] transition-colors duration-400" style={{ color: "#1A1610" }}>
                  {item.pub}
                </p>
                <p className="font-sans text-[9px] tracking-[0.2em] uppercase mt-1" style={{ color: "rgba(26,22,16,0.4)" }}>
                  {item.type} · {item.year}
                </p>
              </div>
              <p className="flex-1 font-serif italic font-light text-lg" style={{ color: "rgba(26,22,16,0.7)" }}>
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
      style={{ background: "#F9F6EE" }}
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
            style={{ fontSize: "clamp(2rem, 4vw, 4.5rem)", color: "#1A1610" }}
            initial={{ y: "100%", opacity: 0 }} animate={inView ? { y: "0%", opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}
          >
            Our persistence.<br /><em className="italic" style={{ color: "#D4AF37" }}>Our history.</em>
          </motion.h2>
        </div>

        <div className="border-t" style={{ borderColor: "rgba(26,22,16,0.1)" }}>
          {AWARDS.map((award, i) => (
            <motion.div
              key={award.year + award.title}
              className="group border-b py-10 md:py-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-12 transition-colors duration-300 hover:bg-black/2"
              style={{ borderColor: "rgba(26,22,16,0.1)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: EASE }}
            >
              <div className="md:w-32 shrink-0">
                <span className="font-serif text-3xl font-light transition-colors duration-500 group-hover:text-[#C5A059]"
                  style={{ color: "#1A1610" }}>
                  {award.year}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-2xl font-light transition-colors duration-500 group-hover:text-[#C5A059]"
                  style={{ color: "#1A1610" }}>
                  {award.title}
                </h3>
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase mt-2" style={{ color: "rgba(26,22,16,0.5)" }}>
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