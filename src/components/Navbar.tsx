"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const NAV_LINKS = [
  { label: "Collection",   href: "/collection"    },
  { label: "Declarations", href: "/declarations"  },
  { label: "Services",     href: "/services"      },
  { label: "About",        href: "/about"         },
];

/* Pages whose hero is dark — drawer and scrolled nav use dark colours */
const DARK_PAGES = ["/collection", "/declarations"];

export function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const { scrollY } = useScroll();
  const pathname    = usePathname();

  const isDark = DARK_PAGES.includes(pathname);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 64));

  /* ── Custom Scroll Handler for Hash Links ─────────────────────────
     Intercepts clicks to hash links if we are already on the target
     page, applying a mathematical offset so the fixed navbar doesn't
     cover the section.
  ──────────────────────────────────────────────────────────────────── */
  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const targetId = href.replace("/#", "");
      const elem = document.getElementById(targetId);
      
      if (elem) {
        const navHeight = 100; // The pixel height buffer
        const elementPosition = elem.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
    setMenuOpen(false); 
  };

  /* ── Colour logic ─────────────────────────────────────────────────
     The Hero left-panel is light, but the right-panel is dark.
     We need the CTA button to be light when unscrolled on the Home page.
  ──────────────────────────────────────────────────────────────────── */
  const textBase  = isDark ? "text-white drop-shadow-md" : "text-black drop-shadow-sm";
  const textHover = "hover:text-bonitha-gold";
  const barColor  = isDark ? "bg-bonitha-silk" : "bg-bonitha-charcoal";

  // Force the CTA to be light if it's a dark page, OR if we are at the top of the Home page
  const forceLightCta = isDark || (pathname === "/" && !scrolled);

  const ctaBorder = forceLightCta
    ? "border-white/60 text-white bg-black/10 backdrop-blur-sm hover:bg-white hover:text-black"
    : "border-black/50 text-black bg-white/20 backdrop-blur-sm hover:bg-black hover:text-white";

  const bgScrolled = isDark ? "rgba(15,10,5,0.98)" : "rgba(255,253,248,0.98)";
  const bgTop      = isDark ? "rgba(0,0,0,0.15)"   : "rgba(255,255,255,0.3)";

  /* Logo filter: light page → black, dark page → white */
  const logoFilter = isDark ? "drop-shadow(0 2px 6px rgba(0,0,0,0.8))" : "brightness(0) drop-shadow(0 1px 4px rgba(255,255,255,0.7))";

  return (
    <motion.nav
      role="navigation"
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between"
      animate={{
        backgroundColor: scrolled ? bgScrolled : bgTop,
        backdropFilter:   scrolled ? "blur(22px)" : "blur(8px)",
        paddingTop:       scrolled ? "0.75rem"  : "1.375rem",
        paddingBottom:    scrolled ? "0.75rem"  : "1.375rem",
        paddingLeft:      "2rem",
        paddingRight:     "2rem",
      }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="flex items-center gap-8 lg:gap-14">
        {/* ── Logo ── */}
        <Link href="/" className="shrink-0" aria-label="Salon Bonitha — Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt="Salon Bonitha"
            className="w-auto transition-[filter] duration-500"
            style={{
              height: "clamp(3.5rem, 6vw, 5.5rem)",
              filter: logoFilter,
            }}
          />
        </Link>
  
        {/* ── Desktop links ── */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10" role="list">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive =
              href.startsWith("/") && !href.startsWith("/#") && pathname === href;
            return (
              <li key={label}>
                <Link
                  href={href}
                  onClick={(e) => handleHashClick(e, href)}
                  className={`group relative font-sans text-[11px] font-medium tracking-[0.24em] uppercase transition-colors duration-300
                    ${isActive ? "text-bonitha-gold" : `${textBase} ${textHover}`}`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-bonitha-gold transition-all duration-300
                      ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ── Desktop CTA ── */}
      <Link
        href="/#contact"
        onClick={(e) => handleHashClick(e, "/#contact")}
        className={`hidden md:inline-block font-sans text-[10px] font-medium tracking-[0.26em] uppercase px-6 py-3 border transition-all duration-300 ${ctaBorder}`}
      >
        Book Now
      </Link>

      {/* ── Mobile hamburger ── */}
      <button
        className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 p-1"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {[
          { animate: { rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 } },
          { animate: { opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 } },
          { animate: { rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 } },
        ].map((props, i) => (
          <motion.span
            key={i}
            className={`block w-full h-px origin-center ${barColor}`}
            animate={props.animate}
            transition={{ duration: 0.32 }}
          />
        ))}
      </button>

      {/* ── Mobile drawer ── */}
      <motion.div
        className="absolute top-full left-0 right-0 overflow-hidden md:hidden"
        style={{
          backgroundColor: isDark ? "rgba(22,14,6,0.97)" : "rgba(255,253,245,0.97)",
          backdropFilter: "blur(22px)",
        }}
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0 }}
        transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.div
          className="flex flex-col items-center gap-8 py-12"
          animate={{ opacity: menuOpen ? 1 : 0 }}
          transition={{ duration: 0.3, delay: menuOpen ? 0.15 : 0 }}
        >
          {/* Drawer logo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt=""
            aria-hidden="true"
            className="mb-2 w-auto"
            style={{
              height: "4rem",
              filter: isDark ? "drop-shadow(0 1px 4px rgba(0,0,0,0.3))" : "brightness(0)",
            }}
          />

          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={(e) => handleHashClick(e, href)}
              className={`font-serif text-3xl font-light transition-colors duration-300
                ${isDark
                  ? "text-bonitha-silk/80 hover:text-bonitha-gold"
                  : "text-bonitha-charcoal hover:text-bonitha-gold"}`}
            >
              {label}
            </Link>
          ))}

          <Link
            href="/#contact"
            onClick={(e) => handleHashClick(e, "/#contact")}
            className={`mt-4 font-sans text-[10px] tracking-[0.28em] uppercase px-8 py-4
              ${isDark
                ? "bg-bonitha-gold text-bonitha-charcoal"
                : "bg-bonitha-charcoal text-bonitha-silk"}`}
          >
            Book Private Consultation
          </Link>
        </motion.div>
      </motion.div>
    </motion.nav>
  );
}