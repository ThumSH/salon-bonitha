"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Navbar }     from "../../components/Navbar";
import { Footer }     from "../../components/Footer";
import { BookingCTA } from "../../components/BookingCTA";
import { Marquee }    from "../../components/Marquee";

const MotionImage = motion(Image);

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Photography Showcase ─────────────────────────────────────── */
const PHOTOGRAPHY = [
  { id: 1, src: "p-21.webp", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: "p-5.webp", span: "md:col-span-1 md:row-span-1" },
  { id: 3, src: "p-6.webp", span: "md:col-span-1 md:row-span-1" },
  { id: 4, src: "p-4.webp", span: "md:col-span-1 md:row-span-1" },
  { id: 5, src: "p-7.webp", span: "md:col-span-2 md:row-span-1" },
] as const;

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(textRef, { once: true, margin: "-5% 0px" });

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const heroBgY   = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <>
      <Navbar />

      <main className="bg-[#FDFBF7]">
        {/* ════════════════════════════════════════════════════
            HERO — elegant editorial text focus
        ════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          // UPDATED: Changed flex-col-reverse to flex-col. Text on top for mobile.
          className="relative min-h-[70vh] md:min-h-[85vh] overflow-hidden flex flex-col md:flex-row bg-[#FDFBF7]"
          aria-label="About page hero"
        >
          {/* Right Content (50%) - SWAPPED TO BE THE FIRST BLOCK IN JSX */}
          <motion.div
            ref={textRef}
            className="relative z-10 w-full md:w-1/2 flex flex-col justify-center px-8 py-24 pt-40 md:px-14 lg:px-20"
            style={{ y: textY }}
          >
            <motion.p
              className="mb-6 font-sans text-[10px] tracking-[0.5em] uppercase text-[#C5A059]"
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: EASE }}
            >
              The Story of Salon Bonitha
            </motion.p>

            <div className="overflow-hidden leading-none mb-4">
              <motion.h1
                className="font-serif font-light text-[#1A1610]"
                style={{ fontSize: "clamp(3.5rem, 9vw, 8.5rem)", lineHeight: 0.95 }}
                initial={{ y: "110%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: EASE_SILK, delay: 0.2 }}
              >
                Two decades of <br />
                <span className="italic text-[#C5A059]">refined artistry.</span>
              </motion.h1>
            </div>

            <motion.div className="mt-10 mb-8 h-px w-20 origin-left bg-[#C5A059]"
              initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.7, ease: EASE }} />

            <motion.p
              className="max-w-2xl font-serif italic font-light text-lg leading-relaxed text-[#1A1610]/70 md:text-xl"
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
            >
              Founded on the belief that every bride deserves to feel like a masterpiece, Salon Bonitha has grown into Sri Lankas premier destination for luxury bridal and editorial styling.
            </motion.p>
          </motion.div>

          {/* Left Image (50%) - SWAPPED TO BE THE SECOND BLOCK IN JSX */}
          <div className="relative z-0 w-full md:w-1/2 min-h-[40vh] md:min-h-[85vh] flex items-center justify-center p-8 md:p-12 lg:p-16">
            <motion.div
              className="relative w-full max-w-lg aspect-4/5 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(26,22,16,0.08)] bg-[#2A2A2A]"
              style={{ y: heroBgY }}
              aria-hidden="true"
            >
              <MotionImage
                src="/p-28.webp"
                alt="About — Salon Bonitha"
                fill
                priority
                className="object-cover object-center"
                style={{ scale: heroScale }}
              />
            </motion.div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            MARQUEE
        ════════════════════════════════════════════════════ */}
        <Marquee theme="light" />

        {/* ════════════════════════════════════════════════════
            FOUNDER SECTION
        ════════════════════════════════════════════════════ */}
        <FounderSection />

        {/* ════════════════════════════════════════════════════
            PHOTOGRAPHY SHOWCASE
        ════════════════════════════════════════════════════ */}
        <PhotographySection />

        {/* ════════════════════════════════════════════════════
            PULL QUOTE
        ════════════════════════════════════════════════════ */}
        <QuoteSection />

        {/* ════════════════════════════════════════════════════
            LOCATION & MAP
        ════════════════════════════════════════════════════ */}
        <AtelierLocation />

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

function FounderSection() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section className="relative bg-white py-24 md:py-32 overflow-hidden" aria-label="Meet the Founder">
      <Image src="/svg2.svg" alt="" width={480} height={480} className="absolute -left-32 top-24 w-120 opacity-[0.03] pointer-events-none" />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-8 md:px-14 grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image */}
        <motion.div
          className="relative aspect-3/4 md:aspect-4/5 overflow-hidden bg-bonitha-ivory"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Image
            src="/own.webp"
            alt="The Founder"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.2, ease: EASE }}
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C5A059] mb-4">The Visionary</p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1610] mb-8 font-light">Meet the Founder</h2>
          <div className="space-y-6 font-sans text-[13px] leading-[2.2] text-[#1A1610]/60">
            <p>
              With a career spanning over twenty years, the founder has redefined the landscape of bridal artistry in Sri Lanka. What began as an intimate studio has blossomed into a sanctuary for women seeking unparalleled elegance and precision on their most important days.
            </p>
            <p>
              Her philosophy is simple: makeup and styling should never mask who you are, but rather elevate your natural grace. She has cultivated a team of senior artists who share this vision, ensuring every client experiences the signature Bonitha touch.
            </p>
            <p>
              From mastering traditional Kandyan and Osariya draping to pioneering contemporary editorial looks, her dedication to the craft remains the heartbeat of our atelier.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PhotographySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section className="relative bg-[#FDFBF7] py-24 md:py-32 overflow-hidden" aria-label="Wedding Photography Showcase">
      <Image src="/svg3.svg" alt="" width={480} height={480} className="absolute -right-32 bottom-24 w-120 opacity-[0.03] pointer-events-none" />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-8 md:px-14">
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C5A059] mb-4">The Gallery</p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1A1610] font-light">Moments in Time</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-[350px]">
          {PHOTOGRAPHY.map((photo, i) => (
            <motion.div
              key={photo.id}
              className={`relative overflow-hidden group bg-white ${photo.span} aspect-square md:aspect-auto`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
            >
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
              <Image
                src={`/${photo.src}`}
                alt="Salon Bonitha Photography"
                fill
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });

  return (
    <section ref={ref} className="bg-white py-32 border-t border-[#1A1610]/5" aria-label="Salon philosophy quote">
      <div className="mx-auto max-w-4xl px-8 text-center md:px-14">
        <motion.div className="mb-8 font-serif font-light leading-none text-[#C5A059]/30 select-none"
          style={{ fontSize: "6rem", lineHeight: 0.7 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          aria-hidden="true">
          “
        </motion.div>
        <motion.blockquote
          className="font-serif italic font-light leading-relaxed text-[#1A1610]/80"
          style={{ fontSize: "clamp(1.2rem, 2.5vw, 2rem)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.2, ease: EASE }}>
          We do not just style hair or apply makeup; we craft the prologue to a womans most cherished memories.
        </motion.blockquote>
        <motion.footer className="mt-10 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}>
          <div className="h-px w-12 bg-[#C5A059]/40" />
          <cite className="font-sans text-[9.5px] not-italic tracking-[0.3em] uppercase text-[#C5A059]">
            Salon Bonitha Philosophy
          </cite>
        </motion.footer>
      </div>
    </section>
  );
}

/* ─── Atelier Location (Map) ────────────────────────────────────── */
function AtelierLocation() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section ref={ref} className="relative bg-[#1A1610] text-[#FDFBF7] py-24 md:py-32 overflow-hidden" aria-label="Location and Contact">
      <Image src="/svg4.svg" alt="" width={400} height={400} className="absolute -left-24 bottom-0 w-100 opacity-5 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-14 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.0, ease: EASE }}
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C5A059] mb-4">Our Sanctuary</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-8 font-light">The Atelier</h2>
          <div className="h-px w-12 bg-[#C5A059]/40 mb-10" />

          <div className="space-y-8 font-sans text-[13px] leading-[2.2] text-[#FDFBF7]/70">
            <div>
              <h3 className="text-[#FDFBF7] font-medium uppercase tracking-widest text-[10px] mb-2">Location</h3>
              <p>Salon Bonitha<br />Pannipitiya, Western Province<br />Sri Lanka</p>
            </div>
            <div>
              <h3 className="text-[#FDFBF7] font-medium uppercase tracking-widest text-[10px] mb-2">Hours</h3>
              <p>Tuesday – Sunday: 9:00 AM – 6:30 PM<br />Monday: Closed (Available for Bridal Bookings)</p>
            </div>
            <div>
              <h3 className="text-[#FDFBF7] font-medium uppercase tracking-widest text-[10px] mb-2">Contact</h3>
              <p>+94 77 123 4567<br />hello@salonbonitha.com</p>
            </div>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          className="relative aspect-square md:aspect-4/3 w-full overflow-hidden bg-[#2A2620]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
        >
          {/* Note the grayscale and contrast filters applied here for aesthetics */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.6847751598807!2d80.20330387358503!3d6.037922528618516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae17394215c60f7%3A0x8eae456f356342c9!2sSalon%20Bonitha!5e0!3m2!1sen!2slk!4v1778297579549!5m2!1sen!2slk"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale opacity-80 contrast-125 transition-all duration-700 hover:opacity-100 hover:grayscale-0 hover:contrast-100"
          />
        </motion.div>
      </div>
    </section>
  );
}