"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Navbar }       from "../components/Navbar";
import { Footer }       from "../components/Footer";
import { BookingCTA }   from "../components/BookingCTA";
import { FlowerAccent } from "../components/FlowerAccent";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Extended Collection Archive ───────────────────────────────── */
const COLLECTION_ITEMS = [
  {
    id: 1, src: "https://images.unsplash.com/photo-1595956553066-524e6c1b48a1?q=80&w=1600&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-2", title: "The Kandyan Queen", detail: "Traditional Osariya · 2024", category: "Bridal"
  },
  {
    id: 2, src: "https://images.unsplash.com/photo-1606136968306-bac2b28c87a5?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1", title: "Modern Grace", detail: "Civil Ceremony · 2023", category: "Bridal"
  },
  {
    id: 3, src: "https://images.unsplash.com/photo-1595286424266-5e58f411e5ae?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1", title: "Heritage Drape", detail: "Bridal Artistry · 2024", category: "Bridal"
  },
  {
    id: 4, src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1", title: "Golden Hour", detail: "Destination Wedding · 2023", category: "Editorial"
  },
  {
    id: 5, src: "https://images.unsplash.com/photo-1583939002660-8f9f603c621e?q=80&w=1600&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-1", title: "The Engagement", detail: "Evening Look · 2024", category: "Bridal"
  },
  {
    id: 6, src: "https://images.unsplash.com/photo-1512496015851-a1fbaf69ba08?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1", title: "Sunset Reception", detail: "Haute Coiffure · 2024", category: "Haute Coiffure"
  },
  {
    id: 7, src: "https://images.unsplash.com/photo-1611077544831-29177aa0d6c2?q=80&w=1600&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-1", title: "Classic Elegance", detail: "Signature Makeup · 2023", category: "Editorial"
  },
  {
    id: 8, src: "https://images.unsplash.com/photo-1533142266403-11be1b4f4c9c?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1", title: "The Homecoming", detail: "Floral Architecture · 2024", category: "Haute Coiffure"
  },
] as const;

const CATEGORIES = ["All", "Bridal", "Haute Coiffure", "Editorial"];

export default function Collection() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(textRef, { once: true, margin: "-5% 0px" });

  const [filter, setFilter] = useState("All");
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const filteredItems = COLLECTION_ITEMS.filter(item => filter === "All" || item.category === filter);

  // Escape key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setLightboxImg(null); };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll lock when lightbox is open
  useEffect(() => {
    if (lightboxImg) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [lightboxImg]);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY       = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroBgY     = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const heroScale   = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <>
      <Navbar />

      <main className="bg-bonitha-charcoal">
        {/* ════════════════════════════════════════════════════
            HERO — The Archive
        ════════════════════════════════════════════════════ */}
        <section
          ref={heroRef}
          className="relative min-h-[75vh] md:min-h-[85vh] overflow-hidden flex flex-col justify-end"
          aria-label="Collection page hero"
        >
        {/* Atmospheric background with Cinematic Image */}
        <motion.div className="absolute inset-0 z-0" style={{ opacity: heroOpacity, y: heroBgY, scale: heroScale }} aria-hidden="true">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611077544831-29177aa0d6c2?q=80&w=2000&auto=format&fit=crop')" }}
          />
          {/* Cinematic dark overlays to make text pop */}
          <div className="absolute inset-0 bg-bonitha-charcoal/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-bonitha-charcoal via-bonitha-charcoal/50 to-transparent" />
          
            <div className="absolute inset-0 opacity-[0.02]" style={{
              backgroundImage: "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)",
            }} />
          </motion.div>

        {/* Floating floral accents */}
        <FlowerAccent src="/3.svg" className="top-12 right-[-5%] w-64 md:w-96 invert mix-blend-overlay" targetOpacity={0.2} />
        <FlowerAccent src="/2.svg" className="bottom-24 left-[-10%] w-64 md:w-[30rem] invert mix-blend-overlay" targetOpacity={0.15} />

          {/* Content */}
          <motion.div
            ref={textRef}
            className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-20 pt-48 md:px-14"
            style={{ y: heroY }}
          >
            <motion.p
              className="mb-6 font-sans text-[9px] tracking-[0.52em] uppercase text-bonitha-gold/80"
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: EASE }}
            >
              Salon Bonitha Archive
            </motion.p>

            <div className="mb-8 overflow-hidden">
              <motion.h1
                className="font-serif font-light text-bonitha-silk"
                style={{ fontSize: "clamp(3.5rem, 9vw, 10rem)", lineHeight: 0.9 }}
                initial={{ y: "108%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: EASE_SILK, delay: 0.1 }}
              >
                The Collection
              </motion.h1>
            </div>

            <motion.div className="mb-8 h-px w-20 origin-left bg-bonitha-gold"
              initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: EASE }} />

            <motion.p
              className="max-w-xl font-serif italic font-light text-lg leading-relaxed text-bonitha-silk/55 md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.65, ease: EASE }}
            >
              A curated gallery of our most cherished brides and editorial 
              transformations. Every image is a testament to the Bonitha legacy.
            </motion.p>
          </motion.div>
        </section>

        {/* ════════════════════════════════════════════════════
            MASONRY GRID
        ════════════════════════════════════════════════════ */}
        <section className="relative z-20 pb-32 lg:pb-48" aria-label="Bridal Gallery">
          <div className="mx-auto max-w-7xl px-4 md:px-14">
            
            {/* ── Category Filters ── */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-16 px-4">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`font-sans text-[10px] uppercase tracking-[0.25em] transition-all duration-300 ${
                    filter === cat 
                      ? "text-bonitha-gold border-b border-bonitha-gold pb-1.5" 
                      : "text-bonitha-silk/40 hover:text-bonitha-silk"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-3 md:auto-rows-[400px]">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, i) => (
                  <CollectionCard key={item.id} item={item} index={i} onClick={() => setLightboxImg(item.src)} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════
            BOOKING CTA
        ════════════════════════════════════════════════════ */}
        <BookingCTA />
      </main>

      {/* ════════════════════════════════════════════════════
          LIGHTBOX OVERLAY
      ════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_SILK }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-bonitha-charcoal/98 p-4 md:p-12 cursor-zoom-out backdrop-blur-md"
            onClick={() => setLightboxImg(null)}
          >
            <button 
              className="absolute top-8 right-8 md:top-12 md:right-12 font-sans text-[10px] tracking-[0.3em] uppercase text-bonitha-silk/50 hover:text-bonitha-gold transition-colors"
              onClick={() => setLightboxImg(null)}
            >
              Close
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE_SILK, delay: 0.1 }}
              src={lightboxImg}
              alt="Fullscreen view"
              className="max-h-full max-w-full object-contain shadow-2xl rounded-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}

/* ─── Sub-components ────────────────────────────────────────────── */

function CollectionCard({ item, index, onClick }: { item: typeof COLLECTION_ITEMS[number]; index: number; onClick: () => void }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  
  return (
    <motion.div
      layout
      ref={ref}
      onClick={onClick}
      className={`group relative overflow-hidden bg-bonitha-charcoal/80 ${item.span} h-[400px] md:h-auto cursor-zoom-in`}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 1.0, ease: EASE, delay: (index % 3) * 0.1 }}
    >
      {/* Image with slow scale on hover */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.03]"
        style={{ backgroundImage: `url('${item.src}')` }}
      />
      
      {/* Hover vignette */}
      <div className="absolute inset-0 bg-black/10 transition-colors duration-700 group-hover:bg-black/40 pointer-events-none" />
      
      {/* Silk-weave grain */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
        backgroundImage: "repeating-linear-gradient(45deg,#D4AF37 0px,#D4AF37 1px,transparent 1px,transparent 9px)"
      }} />
      
      {/* Bottom gradient fade for text legibility */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none transition-opacity duration-700 opacity-80 group-hover:opacity-100" style={{
        background: "linear-gradient(to top,rgba(6,4,2,0.95) 0%,transparent 100%)"
      }} />
      
      {/* Text Content */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8 translate-y-3 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-y-0">
        <h3 className="font-serif text-2xl font-light leading-snug text-white">{item.title}</h3>
        <div className="overflow-hidden">
          <p className="mt-2 font-sans text-[9px] tracking-[0.3em] uppercase text-bonitha-gold/70 translate-y-4 opacity-0 transition-all duration-500 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
            {item.detail}
          </p>
        </div>
      </div>
    </motion.div>
  );
}