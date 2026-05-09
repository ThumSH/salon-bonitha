"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Navbar }     from "../../components/Navbar";
import { Footer }     from "../../components/Footer";
import { BookingCTA } from "../../components/BookingCTA";

const MotionImage = motion.create(Image);

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_SILK = [0.22, 1,    0.36, 1   ] as const;

/* ─── Services data ──────────────────────────────────────────────── */
const SERVICES = [
  {
    no: "01",
    name: "Bridal Makeup",
    tag: "The Signature",
    duration: "3 – 4 hrs",
    img: "/test.jpeg",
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
    img: "p-15.webp",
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
    img: "p-24.webp",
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
    img: "test-2.png",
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
    img: "p-23.webp",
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
          className="relative min-h-[70vh] md:min-h-[85vh] overflow-hidden flex items-end bg-[#0D0A06]"
          aria-label="Services hero"
        >
          {/* Real hero image with parallax */}
          <motion.div
            className="absolute inset-0 z-0"
            style={{ y: heroBgY, scale: heroScale }}
            aria-hidden="true"
          >
            <MotionImage
              src="/silk-2.jpg"
              alt="Services — Salon Bonitha"
              fill
              priority
              className="object-cover object-center"
            />
            {/* Dark scrim overlay for ivory text readability */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(15, 15, 15, 1) 0%, rgba(0, 0, 0, 0) 70%)" }} />
          </motion.div>

          {/* Gold grid overlay */}
          <div className="absolute inset-0 pointer-events-none z-1" style={{
            backgroundImage: "linear-gradient(rgba(197,160,89,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(197,160,89,0.05) 1px, transparent 1px)",
            backgroundSize: "80px 80px"
          }} aria-hidden="true" />

          <motion.div
            ref={textRef}
            className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-24 pt-48 md:px-14"
          >
            <div className="max-w-2xl md:max-w-3xl">
              <motion.div className="flex items-center gap-4 mb-6"
                initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, ease: EASE }}>
                <div className="h-px w-10" style={{ background: "#C5A059" }} />
                <p className="font-sans text-[9px] tracking-[0.52em] uppercase" style={{ color: "#C5A059" }}>
                  Salon Bonitha · The Atelier
                </p>
              </motion.div>

              <div className="overflow-hidden mb-8">
                <motion.h1
                  className="font-serif font-light text-[#FDFBF7]"
                  style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", lineHeight: 0.95, letterSpacing: "-0.02em" }}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={inView ? { y: "0%", opacity: 1 } : {}}
                  transition={{ duration: 1.5, ease: EASE_SILK, delay: 0.15 }}
                >
                  Six arts.<br />
                  <em className="italic" style={{ color: "#C5A059" }}>One sanctuary.</em>
                </motion.h1>
              </div>

              <motion.p
                className="font-serif italic font-light max-w-lg text-lg leading-relaxed"
                style={{ color: "rgba(253,251,247,0.8)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
              >
                Each discipline refined over two decades into an art form
                practised by Sri Lanka&apos;s most sought-after artists.
              </motion.p>
            </div>
          </motion.div>
        </section>

        {/* ── SERVICES ACCORDION ── */}
        <section className="relative py-20 lg:py-32 overflow-hidden" aria-label="Services list">
          <Image src="/svg2.svg" alt="" width={480} height={480} className="absolute -right-32 top-32 w-120 opacity-[0.03] pointer-events-none" />
          <Image src="/svg3.svg" alt="" width={480} height={480} className="absolute -left-32 bottom-32 w-120 opacity-[0.03] pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-14">
            {SERVICES.map((s, i) => (
              <ServiceRow
                key={s.no}
                s={s}
                index={i}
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
  s, index
}: {
  s: typeof SERVICES[number]; index: number;
}) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setImageError(false);
  }, [s.img]);
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.05 }}
    >
      <div
        className="w-full text-left border-t transition-colors duration-500"
        style={{ borderColor: "rgba(212,175,55,0.4)" }}
      >
        <div className="flex items-center gap-6 py-8 md:py-10">
          <span
            className="shrink-0 font-serif font-light transition-colors duration-500"
            style={{
              fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)",
              color: "#D4AF37",
            }}
          >
            {s.no}
          </span>

          <h2
            className="flex-1 font-serif font-light leading-snug transition-colors duration-500"
            style={{
              fontSize: "clamp(1.4rem, 2.4vw, 2.4rem)",
              color: "#1A1610",
            }}
          >
            {s.name}
          </h2>

          <span
            className="hidden md:block font-sans text-[9px] tracking-[0.32em] uppercase transition-all duration-500"
            style={{ color: "#D4AF37" }}
          >
            {s.tag}
          </span>

          <span
            className="hidden md:block font-sans text-[9px] tracking-[0.2em] uppercase transition-all duration-500 mr-4"
            style={{ color: "rgba(26,22,16,0.5)" }}
          >
            {s.duration}
          </span>
        </div>
      </div>

      <div className="overflow-hidden">
            <div className="pb-16 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-20">

              {/* Left — content */}
              <div>
                <p className="font-serif italic font-light text-xl leading-relaxed mb-6" style={{ color: "rgba(26,22,16,0.6)" }}>
                  {s.short}
                </p>
                <div className="h-px w-12 mb-6" style={{ background: "#D4AF37" }} />
                <p className="font-sans text-sm leading-loose" style={{ color: "rgba(26,22,16,0.5)", fontSize: "0.8rem" }}>
                  {s.body}
                </p>

                <div className="mt-8">
                  <p className="font-sans text-[9px] tracking-[0.35em] uppercase mb-4" style={{ color: "#D4AF37" }}>
                    What&apos;s included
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
                <div className="overflow-hidden relative" style={{ aspectRatio: "4/3" }}>
                  {imageError ? (
                    <div className="w-full h-full" style={{ background: s.gradient }} />
                  ) : (
                    <Image
                      src={s.img.startsWith('http') || s.img.startsWith('/') ? s.img : `/${s.img}`}
                      alt={s.name}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      onError={() => setImageError(true)}
                    />
                  )}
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
                          background: "featured" in tier && tier.featured ? "rgba(212,175,55,0.06)" : "transparent",
                          border: "featured" in tier && tier.featured ? "1px solid rgba(212,175,55,0.25)" : "1px solid transparent",
                        }}
                      >
                        <div>
                          <span className="font-sans text-xs font-medium" style={{ color: "featured" in tier && tier.featured ? "#D4AF37" : "rgba(26,22,16,0.7)" }}>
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
      </div>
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
    <section style={{ background: "#1A1610" }} className="relative py-24 lg:py-32 overflow-hidden" aria-label="Why Bonitha">
      <Image src="/svg4.svg" alt="" width={400} height={400} className="absolute -right-24 -top-24 w-100 opacity-5 pointer-events-none" />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-8 md:px-14">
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