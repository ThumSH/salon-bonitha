"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const NAV_LINKS = [
  { label: "Bridal",       href: "/bridal"       },
  { label: "Celebrity",    href: "/celebrity"    },
  { label: "Services",     href: "/services"     },
  { label: "Declarations", href: "/declarations" },
];

// Pages whose hero is dark — nav uses light text when unscrolled
const DARK_PAGES = ["/bridal", "/celebrity", "/declarations", "/collection"];

export function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const { scrollY } = useScroll();
  const pathname    = usePathname();

  const isDark = DARK_PAGES.includes(pathname);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 64));

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const targetId = href.replace("/#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        const offsetPosition = elem.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
    setMenuOpen(false);
  };

  const textBase  = isDark ? "text-white drop-shadow-md" : "text-black drop-shadow-sm";
  const textHover = "hover:text-bonitha-gold";
  const barColor  = isDark ? "bg-bonitha-silk" : "bg-bonitha-charcoal";

  const forceLightCta = isDark || (pathname === "/" && !scrolled);
  const ctaBorder = forceLightCta
    ? "border-white/60 text-white bg-black/10 backdrop-blur-sm hover:bg-white hover:text-black"
    : "border-black/50 text-black bg-white/20 backdrop-blur-sm hover:bg-black hover:text-white";

  const bgScrolled = isDark ? "rgba(15,10,5,0.98)" : "rgba(255,253,248,0.98)";
  const bgTop      = isDark ? "rgba(0,0,0,0.15)"   : "rgba(255,255,255,0.3)";
  const logoFilter = isDark
    ? "drop-shadow(0 2px 6px rgba(0,0,0,0.8))"
    : "brightness(0) drop-shadow(0 1px 4px rgba(255,255,255,0.7))";

  return (
    <motion.nav
      role="navigation"
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between"
      animate={{
        backgroundColor: scrolled ? bgScrolled : bgTop,
        backdropFilter:  scrolled ? "blur(22px)" : "blur(8px)",
        paddingTop:      scrolled ? "0.75rem"  : "1.375rem",
        paddingBottom:   scrolled ? "0.75rem"  : "1.375rem",
        paddingLeft:     "2rem",
        paddingRight:    "2rem",
      }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="flex items-center gap-8 lg:gap-14">
        {/* Logo */}
        <Link href="/" className="shrink-0" aria-label="Salon Bonitha — Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt="Salon Bonitha"
            className="w-auto transition-[filter] duration-500"
            style={{ height: "clamp(3.5rem, 6vw, 5.5rem)", filter: logoFilter }}
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10" role="list">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = pathname === href;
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

      {/* Desktop CTA — WhatsApp booking */}
      <a
        href="https://wa.me/94771234567?text=Hello%20Salon%20Bonitha%2C%20I%27d%20like%20to%20book%20a%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className={`hidden md:inline-flex items-center gap-2 font-sans text-[10px] font-medium tracking-[0.26em] uppercase px-6 py-3 border transition-all duration-300 ${ctaBorder}`}
      >
        {/* WhatsApp icon */}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Book Now
      </a>

      {/* Mobile hamburger */}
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

      {/* Mobile drawer */}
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

          {/* Mobile WhatsApp CTA */}
          <a
            href="https://wa.me/94771234567?text=Hello%20Salon%20Bonitha%2C%20I%27d%20like%20to%20book%20a%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className={`mt-4 inline-flex items-center gap-3 font-sans text-[10px] tracking-[0.28em] uppercase px-8 py-4
              ${isDark
                ? "bg-bonitha-gold text-bonitha-charcoal"
                : "bg-bonitha-charcoal text-bonitha-silk"}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book Private Consultation
          </a>
        </motion.div>
      </motion.div>
    </motion.nav>
  );
}