"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";

const EASE_SILK = [0.22, 1, 0.36, 1] as const;

const INTRO_ITEMS = [
  {
    id: "01",
    label: "Our Philosophy",
    title: "More than makeup.",
    subtitle: "It's an awakening.",
    description: "We believe that every bride possesses a unique, quiet radiance. Our role isn't to mask it, but to bring it to the surface. Using an intuitive blend of time-honoured techniques and modern artistry, we sculpt, drape, and illuminate until your truest self shines through.",
    image: "archi.webp",
    svg: "/3.svg"
  },
  {
    id: "02",
    label: "The Heritage",
    title: "Timeless elegance.",
    subtitle: "Woven in tradition.",
    description: "Honouring Sri Lankan heritage with precision and grace. Every drape of the Osariya, every pleat, and every pin is placed with masterful intention, ensuring you look immaculate from the first step down the aisle to the final dance.",
    image: "m-2.webp",
    svg: "/2.svg"
  },
  {
    id: "03",
    label: "The Artistry",
    title: "Modern mastery.",
    subtitle: "Flawless execution.",
    description: "Fusing time-honoured techniques with contemporary trends to create a look that feels both classic and breathtakingly modern. We curate your features with editorial precision so you remain flawless in every light, from every angle.",
    image: "p-15.webp",
    svg: "/4.svg"
  }
];

export function IntroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const n = INTRO_ITEMS.length;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(Math.floor(v * n), n - 1);
    setActiveIdx(idx);
  });

  const item = INTRO_ITEMS[activeIdx];
  const isEven = activeIdx % 2 === 0;

  /* Subtle continuous scale on the image as user scrolls */
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      ref={containerRef}
          style={{ height: `calc(${n * 150}vh + 12rem)` }}
      className="relative bg-bonitha-alabaster"
      aria-label="Introduction"
    >
      {/* ── Spacer to create a gap after the Hero section ── */}
      <div className="h-32 w-full lg:h-48" aria-hidden="true" />

      {/* ── Sticky Viewport ── */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-8 md:px-14">
        
        <div className={`flex w-full max-w-7xl flex-col items-center gap-16 lg:gap-24 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
          
          {/* ── Portrait Image Panel (Glides Left/Right) ── */}
          <motion.div
            layout
            transition={{ duration: 1.4, ease: EASE_SILK }}
            className="relative mx-auto w-full max-w-md aspect-3/4 lg:mx-0 lg:w-1/2 shrink-0"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.15, filter: "blur(12px)" }}
                transition={{ duration: 0.8, ease: EASE_SILK }}
                className="absolute inset-0 overflow-hidden bg-bonitha-charcoal/5"
              >
                <motion.div
                  className="absolute inset-0 bg-cover bg-center origin-center"
                  style={{ backgroundImage: `url('${item.image}')`, scale: imageScale }}
                />
                
                {/* Silk-weave grain over the image */}
                <div
                  className="absolute inset-0 opacity-[0.05] pointer-events-none"
                  style={{ backgroundImage: "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)" }}
                />
                
                {/* Elegant bottom vignette */}
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {/* Decorative Gold Frame Offset (Glides left/right too) */}
            <motion.div
              layout
              transition={{ duration: 1.4, ease: EASE_SILK }}
              className={`absolute -bottom-6 -z-10 h-full w-full border border-bonitha-gold/40 ${isEven ? '-left-6' : '-right-6'}`}
            />
          </motion.div>

          {/* ── Text Content (Glides Right/Left) ── */}
          <motion.div
            layout
            transition={{ duration: 1.4, ease: EASE_SILK }}
            className="flex flex-col justify-center lg:w-1/2"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, filter: "blur(8px)", y: 30 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(8px)", y: -30 }}
                transition={{ duration: 0.8, ease: EASE_SILK }}
                className="relative flex flex-col justify-center"
              >
                {/* ── Slide SVG Watermark ── */}
                <motion.img 
                  src={item.svg} 
                  alt=""
                  className={`absolute top-1/2 -translate-y-1/2 -z-10 w-88 md:w-xl mix-blend-multiply pointer-events-none ${isEven ? 'right-[-10%] md:right-[-25%]' : 'left-[-10%] md:left-[-25%]'}`}
                  initial={{ opacity: 0, scale: 0.85, rotate: isEven ? -8 : 8 }}
                  animate={{ opacity: 0.08, scale: 1, rotate: 0 }}
                  transition={{ duration: 1.4, ease: EASE_SILK, delay: 0.2 }}
                />

                <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, delay: 0.2, ease: EASE_SILK }} className="mb-6 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold">
                  {item.label}
                </motion.p>

                <div className="mb-8 overflow-hidden">
                  <motion.h2
                    className="font-serif font-light leading-[1.08] text-bonitha-charcoal"
                    style={{ fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)" }}
                    initial={{ y: "100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} transition={{ duration: 1.2, delay: 0.3, ease: EASE_SILK }}
                  >
                    {item.title}
                    <br />
                    <span className="italic text-bonitha-charcoal/60">{item.subtitle}</span>
                  </motion.h2>
                </div>

                <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.4, ease: EASE_SILK }} className="mb-8 h-px w-16 origin-left bg-bonitha-gold" />

                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, delay: 0.5, ease: EASE_SILK }} className="font-sans text-[13px] leading-[1.9] text-bonitha-charcoal/60 max-w-lg">
                  {item.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>

        {/* ── Scroll Progress Indicators (Desktop) ── */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-20">
          {INTRO_ITEMS.map((_, i) => (
            <div
              key={i}
              className="w-px transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
              style={{
                height: i === activeIdx ? "36px" : "10px",
                backgroundColor: i === activeIdx ? "#D4AF37" : "rgba(22, 13, 6, 0.15)"
              }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}