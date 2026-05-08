"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const AWARDS = [
  {
    year: "2024",
    title: "Bridal Salon of the Year",
    org: "Sri Lanka Beauty & Hair Awards",
    desc: "Awarded for unparalleled excellence in bridal transformations and customer experience."
  },
  {
    year: "2022",
    title: "Excellence in Haute Coiffure",
    org: "Asian Beauty Excellence",
    desc: "Recognizing our innovative approach to traditional and modern hair architecture."
  },
  {
    year: "2019",
    title: "Master Artist of the Year",
    org: "National Makeup Guild",
    desc: "A milestone achievement celebrating our founder's lifelong dedication to the craft."
  },
  {
    year: "2015",
    title: "Best Celebrity Styling",
    org: "Colombo Fashion & Arts",
    desc: "Honoring our consistent presence and influence on the national red carpet."
  },
  {
    year: "2005",
    title: "Heritage Preservation",
    org: "Cultural Arts Society",
    desc: "For our dedication to mastering and preserving the authentic Kandyan Osariya drape."
  }
] as const;

export function Awards() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section className="relative overflow-hidden bg-bonitha-charcoal py-32 lg:py-48" aria-label="Our Awards & History">
      <div className="mx-auto max-w-7xl px-8 md:px-14">
        
        {/* ── Header ── */}
        <div ref={ref} className="mb-20 md:mb-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.p className="mb-5 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold" initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: EASE }}>
              A Legacy of Excellence
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2 className="font-serif font-light leading-[1.08] text-bonitha-silk" style={{ fontSize: "clamp(2.4rem, 4.5vw, 5rem)" }} initial={{ y: "100%", opacity: 0 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
                Our persistence.<br />
                <span className="italic text-bonitha-gold/85">Our history.</span>
              </motion.h2>
            </div>
          </div>
          <motion.p className="font-sans text-[13px] leading-[1.9] text-bonitha-silk/45 max-w-sm" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.3, ease: EASE }}>
            Over two decades of refining our craft, recognized by the industry&apos;s most prestigious institutions.
          </motion.p>
        </div>

        {/* ── Awards List ── */}
        <div className="flex flex-col border-t border-bonitha-silk/10">
          {AWARDS.map((award, i) => (
            <motion.div key={award.year + award.title} className="group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 border-b border-bonitha-silk/10 py-10 md:py-12 transition-colors hover:bg-bonitha-silk/[0.02]" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: EASE }}>
              <div className="md:w-32 shrink-0">
                <span className="font-serif text-3xl font-light text-bonitha-gold/60 group-hover:text-bonitha-gold transition-colors duration-500">
                  {award.year}
                </span>
              </div>
              
              <div className="flex-1">
                <h3 className="font-serif text-2xl font-light text-bonitha-silk group-hover:text-bonitha-gold transition-colors duration-500">
                  {award.title}
                </h3>
                <p className="mt-2 font-sans text-[10px] tracking-[0.2em] uppercase text-bonitha-silk/40">
                  {award.org}
                </p>
              </div>
              <div className="md:w-[35%] shrink-0">
                <p className="font-sans text-[13px] leading-[1.8] text-bonitha-silk/45">{award.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}