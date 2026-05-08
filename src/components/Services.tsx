"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FlowerAccent } from "./FlowerAccent";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

const SERVICES = [
  {
    index: "01",
    title: "Bridal Makeup",
    body: "A complete transformation from the first trial to the altar. We study your features, your heritage, and your vision — then craft a look that is unmistakably and unforgettably you.",
    tag: "The Signature",
  },
  {
    index: "02",
    title: "Hair Architecture",
    body: "Sculptural hair styling that draws on Sri Lanka's rich cultural heritage. Whether a towering Kandyan crown or a fluid contemporary wave, each style is an original work of art.",
    tag: "The Crown",
  },
  {
    index: "03",
    title: "Saree Draping",
    body: "The mastery of Kandyan, Osariya, and modern draping styles. Precision pleats, architectural folds — draped so immaculately it holds through eight hours of ceremony.",
    tag: "The Tradition",
  },
  {
    index: "04",
    title: "Mehndi Artistry",
    body: "Intricate henna narratives by master artists who fuse traditional geometric motifs with contemporary flourishes. Every design tells the story of your union.",
    tag: "The Story",
  },
  {
    index: "05",
    title: "Celebrity Styling",
    body: "Red carpet to silver screen. We have styled Sri Lanka's most celebrated actors, politicians, and socialites for their most important public moments.",
    tag: "The Icon",
  },
  {
    index: "06",
    title: "Engagement Looks",
    body: "The prologue to your bridal story. Your engagement look sets the tone for everything that follows — and we ensure that first statement is one of quiet, confident magnificence.",
    tag: "The Prologue",
  },
] as const;

function ServiceRow({
  s,
  index,
  isOpen,
  onToggle,
}: {
  s: typeof SERVICES[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.06 }}
    >
      {/* Row header */}
      <button
        onClick={onToggle}
        className="group w-full text-left border-t border-bonitha-charcoal/10 hover:border-bonitha-gold/40 transition-colors duration-500"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-6 py-7 md:py-8">
          {/* Index */}
          <span
            className="shrink-0 font-serif font-light leading-none transition-colors duration-500"
            style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)" }}
            aria-hidden
          >
            <span className={isOpen ? "text-bonitha-gold" : "text-bonitha-charcoal/15 group-hover:text-bonitha-gold/40"}>
              {s.index}
            </span>
          </span>

          {/* Title */}
          <h3
            className={`flex-1 font-serif font-light leading-snug transition-colors duration-500 ${
              isOpen ? "text-bonitha-charcoal" : "text-bonitha-charcoal/70 group-hover:text-bonitha-charcoal"
            }`}
            style={{ fontSize: "clamp(1.35rem, 2.4vw, 2.4rem)" }}
          >
            {s.title}
          </h3>

          {/* Tag — desktop only */}
          <span
            className={`hidden md:block font-sans text-[9px] tracking-[0.32em] uppercase transition-all duration-500 ${
              isOpen ? "text-bonitha-gold" : "text-bonitha-charcoal/25 group-hover:text-bonitha-charcoal/40"
            }`}
          >
            {s.tag}
          </span>

          {/* Plus / minus indicator */}
          <span
            className={`shrink-0 ml-4 font-sans text-xl font-light leading-none transition-all duration-500 ${
              isOpen ? "text-bonitha-gold rotate-45" : "text-bonitha-charcoal/30 group-hover:text-bonitha-gold/60"
            }`}
            style={{ display: "inline-block", transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transitionProperty: "transform, color" }}
            aria-hidden
          >
            +
          </span>
        </div>
      </button>

      {/* Expandable body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE_SILK }}
            className="overflow-hidden"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-16 pb-10 pl-0 md:pl-[calc(clamp(1.6rem,2.8vw,2.6rem)+1.5rem)]">
              {/* Gold rule */}
              <div className="hidden md:block h-px w-10 mt-3 shrink-0 bg-bonitha-gold" />

              <div className="flex flex-col gap-5">
                <p className="font-sans text-[13px] leading-[1.9] text-bonitha-charcoal/55 max-w-2xl">
                  {s.body}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 font-sans text-[9.5px] tracking-[0.3em] uppercase text-bonitha-gold hover:text-bonitha-charcoal transition-colors duration-300"
                >
                  Enquire
                  <span className="h-px w-6 bg-current" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Services() {
  const headRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(headRef, { once: true, margin: "-12% 0px" });
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section
      id="atelier"
      className="relative overflow-hidden bg-bonitha-silk py-32 lg:py-48"
      aria-label="Services"
    >
      {/* Floating floral accent - fills empty space opposite the header */}
      <FlowerAccent src="/3.svg" className="top-24 right-[-10%] w-80 md:right-[-5%] md:w-[36rem]" targetOpacity={0.12} />

      <div className="mx-auto max-w-7xl px-8 md:px-14">

        {/* ── Header ── */}
        <div ref={headRef} className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg">
            <motion.p
              className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              The Atelier
            </motion.p>

            <div className="overflow-hidden">
              <motion.h2
                className="font-serif font-light leading-[1.08] text-bonitha-charcoal"
                style={{ fontSize: "clamp(2.4rem, 4.5vw, 5rem)" }}
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.1, ease: EASE_SILK }}
              >
                Six arts.
                <br />
                <span className="italic">One sanctuary.</span>
              </motion.h2>
            </div>
          </div>

          <motion.p
            className="mt-6 md:mt-0 font-sans text-[12px] leading-[1.85] text-bonitha-charcoal/40 max-w-xs"
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          >
            Each discipline refined over two decades into an art form practised
            by Sri Lanka&apos;s most sought-after artists.
          </motion.p>
        </div>

        {/* ── Service accordion ── */}
        <div>
          {SERVICES.map((s, i) => (
            <ServiceRow
              key={s.index}
              s={s}
              index={i}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
          {/* Final bottom border */}
          <div className="border-t border-bonitha-charcoal/10" />
        </div>

      </div>
    </section>
  );
}
