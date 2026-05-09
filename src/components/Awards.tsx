"use client";

import { useRef } from "react";
import Image from "next/image";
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
        <div ref={ref} className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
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

        {/* ── Content Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* ── Left: Award Image Space ── */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.2, ease: EASE }}
          >
            <div className="sticky top-32 w-full aspect-4/3 bg-bonitha-silk/5 border border-bonitha-silk/10 flex items-center justify-center overflow-hidden rounded-sm">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-bonitha-silk/30 text-center px-6">
                Award Image Placeholder
              </span>
              {/* Add your <img> tag here once ready */}
              <Image src="/awards.webp" alt="Award" fill className="object-cover" />
            </div>
          </motion.div>

          {/* ── Right: Awards List ── */}
          <div className="lg:col-span-7 flex flex-col border-t border-bonitha-silk/10 mt-8 lg:mt-0">
            {AWARDS.map((award, i) => (
              <motion.div key={award.year + award.title} className="group flex flex-col sm:flex-row sm:items-start gap-6 border-b border-bonitha-silk/10 py-10 transition-colors hover:bg-bonitha-silk/2" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: EASE }}>
                <div className="sm:w-28 shrink-0">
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
                  <p className="mt-4 font-sans text-[13px] leading-[1.8] text-bonitha-silk/45">
                    {award.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}