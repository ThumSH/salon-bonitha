"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Navbar }     from "../../components/Navbar";
import { Footer }     from "../../components/Footer";
import { BookingCTA } from "../../components/BookingCTA";
import { FlowerAccent } from "../../components/FlowerAccent";

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Services data ──────────────────────────────────────────────── */
const SERVICES = [
  {
    no: "01",
    name: "Bridal Makeup",
    tag: "The Signature",
    duration: "3 – 4 hrs",
    img: "https://images.unsplash.com/photo-1595956553066-524e6c1b48a1?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#C4A882 0%,#8B6347 45%,#5C3D24 100%)",
    short: "A complete transformation crafted for the most important morning of your life.",
    body: "From the first trial to the altar, we study your features, your heritage, and your vision. Every element — skin, eye, lip, brow — is perfected over multiple sessions until the reflection matches the dream you have carried. Our senior artists arrive at your door on the morning of your wedding, ensuring your experience is serene, unhurried, and extraordinary.",
    includes: ["Pre-bridal consultation", "Full trial session", "Wedding day makeup", "Touch-up kit & guide"],
    tiers: [
      { name: "Essential", price: "On enquiry", note: "Makeup only" },
      { name: "Signature", price: "On enquiry", note: "Makeup + Trial", featured: true },
      { name: "Royal",     price: "On enquiry", note: "Full Bonitha experience" },
    ],
  },
  {
    no: "02",
    name: "Hair Architecture",
    tag: "The Crown",
    duration: "2 – 3 hrs",
    img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#1A1A2E 0%,#2E2E4A 45%,#4A4A6A 100%)",
    short: "Sculptural hair styling that honours Sri Lanka's cultural heritage.",
    body: "Whether a towering Kandyan crown, a fluid contemporary wave, or a braided Osariya-matched updo, each style is an original work of art. We work with your hair's natural texture, structure, and length to construct styles that hold from ceremony through the last dance — without a single pin out of place.",
    includes: ["Hair consultation", "Style trial session", "Wedding day styling", "Mini care kit"],
    tiers: [
      { name: "Essential", price: "On enquiry", note: "Style only" },
      { name: "Signature", price: "On enquiry", note: "Style + Trial", featured: true },
      { name: "Royal",     price: "On enquiry", note: "Style + Extensions option" },
    ],
  },
  {
    no: "03",
    name: "Saree Draping",
    tag: "The Tradition",
    duration: "1 – 2 hrs",
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#8B2550 0%,#C4365A 45%,#D4AF37 100%)",
    short: "The mastery of Kandyan, Osariya, and contemporary draping traditions.",
    body: "Precision pleats and architectural folds, draped so immaculately they hold through eight hours of ceremony, dance, and celebration. Our draping artists are specialists in Kandyan, Osariya, Nivi, and modern fusion styles. We arrive with every tool needed to ensure your saree looks as perfect at midnight as it did at the ceremony.",
    includes: ["Pre-draping consultation", "Drape trial", "Wedding day draping", "Emergency pin kit"],
    tiers: [
      { name: "Kandyan",    price: "On enquiry", note: "Traditional style" },
      { name: "Osariya",    price: "On enquiry", note: "Heritage drape", featured: true },
      { name: "Fusion",     price: "On enquiry", note: "Contemporary + traditional" },
    ],
  },
  {
    no: "04",
    name: "Mehndi Artistry",
    tag: "The Story",
    duration: "2 – 4 hrs",
    img: "https://images.unsplash.com/photo-1607748851687-ba9a10438621?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#2C1810 0%,#5C3020 45%,#8B4513 100%)",
    short: "Intricate henna narratives that tell the story of your union.",
    body: "Our master mehndi artists fuse traditional geometric motifs with contemporary flourishes to create designs that feel deeply personal. We use only the finest natural henna, ensuring a rich, long-lasting stain. Every design is discussed in detail during consultation — we learn your story and weave it into the pattern.",
    includes: ["Design consultation", "Natural henna only", "Bridal hands & feet", "Touch-up on the day"],
    tiers: [
      { name: "Hands",      price: "On enquiry", note: "Both hands" },
      { name: "Full Bridal", price: "On enquiry", note: "Hands + feet", featured: true },
      { name: "Party",      price: "On enquiry", note: "Simple design, quick" },
    ],
  },
  {
    no: "05",
    name: "Celebrity Styling",
    tag: "The Icon",
    duration: "Varies",
    img: "https://images.unsplash.com/photo-1606136968306-bac2b28c87a5?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#060402 0%,#1B1208 45%,#2E1B0F 100%)",
    short: "Red carpet, editorial, events — for the woman who is always watched.",
    body: "We have styled Sri Lanka's most celebrated actors, presenters, politicians, and socialites for their most important public moments. From television appearances to magazine covers, from red carpets to gala evenings — our celebrity team understands the demands of camera, flash, and crowd. Available on a retained or per-event basis.",
    includes: ["Style consultation", "Event-specific look", "Camera-tested artistry", "Touch-up during event"],
    tiers: [
      { name: "Per Event",  price: "On enquiry", note: "Single occasion" },
      { name: "Retainer",   price: "On enquiry", note: "Ongoing collaboration", featured: true },
      { name: "Campaign",   price: "On enquiry", note: "Editorial / shoot" },
    ],
  },
  {
    no: "06",
    name: "Engagement Looks",
    tag: "The Prologue",
    duration: "2 – 3 hrs",
    img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(145deg,#E8D5C4 0%,#C4A882 45%,#A08060 100%)",
    short: "The prologue to your bridal story — your first statement as a bride-to-be.",
    body: "Your engagement look sets the tone for everything that follows. We create looks that feel elevated yet natural — befitting the milestone, photographed beautifully in any light. Whether an intimate ceremony or a grand family celebration, we ensure this first moment is one of radiant, confident magnificence.",
    includes: ["Style consultation", "Engagement day makeup", "Hair styling", "Minimal touch-up kit"],
    tiers: [
      { name: "Makeup Only", price: "On enquiry", note: "Face + neck" },
      { name: "Full Look",   price: "On enquiry", note: "Makeup + hair", featured: true },
      { name: "With Saree",  price: "On enquiry", note: "Full look + draping" },
    ],
  },
] as const;

/* ─── Page ───────────────────────────────────────────────────────── */
export default function ServicesPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(textRef, { once: true, margin: "-5% 0px" });

  return (
    <>
      <Navbar />

      <main style={{ background: "#F9F6EE" }}>

        {/* ── HERO ── */}
        <section
          ref={heroRef}
          className="relative overflow-hidden flex items-end"
          style={{ minHeight: "55vh", background: "#F2EDE4" }}
          aria-label="Services hero"
        >
          <FlowerAccent src="/1.svg" className="top-0 right-[-8%] w-96 md:w-[40rem] mix-blend-multiply" targetOpacity={0.12} />
          <FlowerAccent src="/4.svg" className="bottom-0 left-[-5%] w-72 md:w-80 mix-blend-multiply" targetOpacity={0.08} />

          <motion.div
            ref={textRef}
            className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-20 pt-40 md:px-14"
          >
            <motion.div className="flex items-center gap-4 mb-6"
              initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: EASE }}>
              <div className="h-px w-10" style={{ background: "#D4AF37" }} />
              <p className="font-sans text-[9px] tracking-[0.52em] uppercase" style={{ color: "#D4AF37" }}>
                Salon Bonitha · The Atelier
              </p>
            </motion.div>

            <div className="overflow-hidden mb-8">
              <motion.h1
                className="font-serif font-light"
                style={{ fontSize: "clamp(3rem, 7vw, 7.5rem)", lineHeight: 0.95, color: "#1A1610", letterSpacing: "-0.02em" }}
                initial={{ y: "110%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: EASE_SILK, delay: 0.15 }}
              >
                Six arts.<br />
                <em className="italic" style={{ color: "#D4AF37" }}>One sanctuary.</em>
              </motion.h1>
            </div>

            <motion.p
              className="font-serif italic font-light max-w-lg text-lg leading-relaxed"
              style={{ color: "rgba(26,22,16,0.5)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
            >
              Each discipline refined over two decades into an art form
              practised by Sri Lankas most sought-after artists.
            </motion.p>
          </motion.div>
        </section>

        {/* ── SERVICES ACCORDION ── */}
        <section className="py-20 lg:py-32" aria-label="Services list">
          <div className="max-w-7xl mx-auto px-8 md:px-14">
            {SERVICES.map((s, i) => (
              <ServiceRow
                key={s.no}
                s={s}
                index={i}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
            <div className="border-t" style={{ borderColor: "rgba(26,22,16,0.1)" }} />
          </div>
        </section>

        {/* ── WHY BONITHA STRIP ── */}
        <WhyStrip />

        {/* ── BOOKING CTA ── */}
        <BookingCTA />
      </main>

      <Footer />
    </>
  );
}

/* ─── Service Row ─────────────────────────────────────────────────── */
function ServiceRow({
  s, index, isOpen, onToggle,
}: {
  s: typeof SERVICES[number]; index: number; isOpen: boolean; onToggle: () => void;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.05 }}
    >
      <button
        onClick={onToggle}
        className="group w-full text-left border-t transition-colors duration-500"
        style={{ borderColor: isOpen ? "rgba(212,175,55,0.4)" : "rgba(26,22,16,0.1)" }}
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-6 py-8 md:py-10">
          <span
            className="shrink-0 font-serif font-light transition-colors duration-500"
            style={{
              fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)",
              color: isOpen ? "#D4AF37" : "rgba(26,22,16,0.15)",
            }}
          >
            {s.no}
          </span>

          <h2
            className="flex-1 font-serif font-light leading-snug transition-colors duration-500"
            style={{
              fontSize: "clamp(1.4rem, 2.4vw, 2.4rem)",
              color: isOpen ? "#1A1610" : "rgba(26,22,16,0.7)",
            }}
          >
            {s.name}
          </h2>

          <span
            className="hidden md:block font-sans text-[9px] tracking-[0.32em] uppercase transition-all duration-500"
            style={{ color: isOpen ? "#D4AF37" : "rgba(26,22,16,0.25)" }}
          >
            {s.tag}
          </span>

          <span
            className="hidden md:block font-sans text-[9px] tracking-[0.2em] uppercase transition-all duration-500 mr-4"
            style={{ color: isOpen ? "rgba(26,22,16,0.5)" : "rgba(26,22,16,0.2)" }}
          >
            {s.duration}
          </span>

          <span
            className="shrink-0 font-light text-xl transition-all duration-500"
            style={{
              color: isOpen ? "#D4AF37" : "rgba(26,22,16,0.3)",
              display: "inline-block",
              transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
              transitionProperty: "transform, color",
            }}
            aria-hidden
          >
            +
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE_SILK }}
            className="overflow-hidden"
          >
            <div className="pb-16 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

              {/* Left — content */}
              <div>
                <p className="font-serif italic font-light text-xl leading-relaxed mb-6" style={{ color: "rgba(26,22,16,0.6)" }}>
                  {s.short}
                </p>
                <div className="h-px w-12 mb-6" style={{ background: "#D4AF37" }} />
                <p className="font-sans text-sm leading-[2]" style={{ color: "rgba(26,22,16,0.5)", fontSize: "0.8rem" }}>
                  {s.body}
                </p>

                <div className="mt-8">
                  <p className="font-sans text-[9px] tracking-[0.35em] uppercase mb-4" style={{ color: "#D4AF37" }}>
                    What's included
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span style={{ color: "rgba(212,175,55,0.6)", fontSize: "10px" }}>✦</span>
                        <span className="font-sans" style={{ fontSize: "0.78rem", color: "rgba(26,22,16,0.55)" }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <a
                    href={`https://wa.me/94771234567?text=Hello%20Salon%20Bonitha%2C%20I%27m%20interested%20in%20${encodeURIComponent(s.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 font-sans text-[9px] tracking-[0.3em] uppercase px-7 py-3.5 transition-all duration-300"
                    style={{ background: "#1A1610", color: "#EDE8DC" }}
                  >
                    Enquire via WhatsApp
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                  <Link
                    href="/bridal"
                    className="font-sans text-[9px] tracking-[0.3em] uppercase transition-colors duration-300"
                    style={{ color: "rgba(26,22,16,0.4)" }}
                  >
                    See Bridal Packages →
                  </Link>
                </div>
              </div>

              {/* Right — image + tiers */}
              <div className="flex flex-col gap-6">
                <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.background = s.gradient;
                      (e.target as HTMLImageElement).removeAttribute("src");
                    }}
                  />
                </div>

                <div style={{ background: "rgba(26,22,16,0.03)", border: "1px solid rgba(26,22,16,0.06)" }} className="p-5">
                  <p className="font-sans text-[9px] tracking-[0.35em] uppercase mb-4" style={{ color: "#D4AF37" }}>
                    Packages
                  </p>
                  <div className="space-y-2">
                    {s.tiers.map((tier) => (
                      <div
                        key={tier.name}
                        className="flex items-center justify-between py-2.5 px-3"
                        style={{
                          background: tier.featured ? "rgba(212,175,55,0.06)" : "transparent",
                          border: tier.featured ? "1px solid rgba(212,175,55,0.25)" : "1px solid transparent",
                        }}
                      >
                        <div>
                          <span className="font-sans text-xs font-medium" style={{ color: tier.featured ? "#D4AF37" : "rgba(26,22,16,0.7)" }}>
                            {tier.name}
                          </span>
                          <span className="font-sans text-[9px] ml-2" style={{ color: "rgba(26,22,16,0.35)" }}>
                            {tier.note}
                          </span>
                        </div>
                        <span className="font-sans text-[9px] tracking-[0.15em]" style={{ color: "rgba(26,22,16,0.4)" }}>
                          {tier.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Why Strip ────────────────────────────────────────────────────── */
function WhyStrip() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const POINTS = [
    { icon: "◇", title: "Senior Artists Only",    body: "Every appointment, every time. No juniors on your wedding day." },
    { icon: "✦", title: "Skin-First Philosophy",  body: "We work with your skin, not over it. Radiance from within." },
    { icon: "◈", title: "Heritage & Modernity",   body: "Deep Sri Lankan tradition, elevated with contemporary technique." },
    { icon: "◉", title: "Private Consultations",  body: "Every client is understood before a single brush is lifted." },
  ] as const;

  return (
    <section style={{ background: "#1A1610" }} className="py-24 lg:py-32" aria-label="Why Bonitha">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(212,175,55,0.1)" }}>
          {POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              className="p-8 lg:p-10"
              style={{ background: "#1A1610" }}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              <div className="text-2xl mb-6" style={{ color: "rgba(212,175,55,0.4)" }}>{p.icon}</div>
              <h3 className="font-serif font-light text-lg mb-3" style={{ color: "#EDE8DC" }}>{p.title}</h3>
              <div className="h-px w-6 mb-4" style={{ background: "#D4AF37" }} />
              <p className="font-sans text-[12.5px] leading-[1.9]" style={{ color: "rgba(237,232,220,0.4)" }}>{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}