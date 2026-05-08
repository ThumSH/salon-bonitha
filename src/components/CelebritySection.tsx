"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform, type Variants } from "framer-motion";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const GALLERY = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1595956553066-524e6c1b48a1?q=80&w=1600&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1606136968306-bac2b28c87a5?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1595286424266-5e58f411e5ae?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1583939002660-8f9f603c621e?q=80&w=1600&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1512496015851-a1fbaf69ba08?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1611077544831-29177aa0d6c2?q=80&w=1600&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-1",
  },
] as const;

const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 52, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 1.0, ease: EASE, delay: i * 0.12 },
  }),
};

export function CelebritySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);
  const inView     = useInView(headRef, { once: true, margin: "-10% 0px" });

  /* Subtle vertical parallax on the background glow */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative overflow-hidden bg-bonitha-charcoal py-32 lg:py-48"
      aria-label="Gallery Preview"
    >
      {/* Atmospheric gold bloom — parallaxes independently */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ y: glowY }}
        aria-hidden="true"
      >
        <div
          style={{
            position: "absolute", inset: 0,
            backgroundImage:
              "radial-gradient(ellipse 65% 50% at 20% 55%,rgba(212,175,55,0.07) 0%,transparent 65%)," +
              "radial-gradient(ellipse 40% 40% at 80% 35%,rgba(212,175,55,0.05) 0%,transparent 55%)",
          }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-8 md:px-14">

        {/* ── Header ── */}
        <div ref={headRef} className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              className="mb-4 font-sans text-[9px] tracking-[0.48em] uppercase text-bonitha-gold"
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: EASE }}
            >
              Our Portfolio
            </motion.p>

            <div className="overflow-hidden">
              <motion.h2
                className="font-serif font-light leading-[1.05] text-bonitha-silk"
                style={{ fontSize: "clamp(2.4rem, 4.5vw, 5rem)" }}
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
              A gallery of
                <br />
              <span className="italic text-bonitha-gold/85">transformations.</span>
              </motion.h2>
            </div>
          </div>

          <motion.div
            className="mt-8 md:mt-0"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          >
            <Link
              href="/#collections"
              className="group inline-flex items-center gap-3 font-sans text-[10px] tracking-[0.28em] uppercase text-bonitha-silk/40 hover:text-bonitha-gold transition-colors duration-300"
            >
              View Full Gallery
              <span className="h-px w-8 bg-current transition-all duration-300 group-hover:w-14" />
            </Link>
          </motion.div>
        </div>

        {/* ── Gallery Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:auto-rows-[340px]">
            {GALLERY.map((img, i) => (
              <motion.div
                key={img.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
              animate={inView ? "visible" : "hidden"}
                className={`group relative overflow-hidden bg-bonitha-charcoal/40 ${img.span} h-[340px] md:h-auto cursor-default`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
                  style={{ backgroundImage: `url('${img.src}')` }}
                />
                {/* Subtle hover vignette overlay */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/20 pointer-events-none" />
                
                {/* Silk-weave grain */}
                <div
                  className="absolute inset-0 opacity-[0.04] pointer-events-none"
                  style={{ backgroundImage: "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)" }}
                />
              </motion.div>
            ))}
          </div>

      </div>
    </section>
  );
}
