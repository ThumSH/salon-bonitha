"use client";

import Image from "next/image";
import Link from "next/link";

const SERVICES = [
  { name: "Bridal Makeup", href: "/services" },
  { name: "Hair Architecture", href: "/services" },
  { name: "Saree Draping", href: "/services" },
  { name: "Mehndi Artistry", href: "/services" },
  { name: "Celebrity Styling", href: "/services" },
  { name: "Engagement Looks", href: "/services" },
];

const DISCOVER = [
  { name: "Our Story", href: "/about" },
  { name: "Collection", href: "/collection" },
  { name: "Services", href: "/services" },
  { name: "Declarations", href: "/declarations" },
  { name: "Book Consultation", href: "/booking" },
];

const SOCIALS = [
  { 
    label: "Instagram",  
    href: "#",
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    )
  },
  { 
    label: "Facebook",   
    href: "#",
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    )
  },
  { 
    label: "TikTok",  
    href: "#",
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
      </svg>
    )
  },
];

export function Footer() {
  return (
    <footer className="bg-bonitha-charcoal text-bonitha-silk">
      {/* Main grid */}
      <div className="mx-auto max-w-7xl px-8 pb-12 pt-24 md:px-16">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand & Newsletter column */}
          <div className="md:col-span-2 lg:col-span-1">
            <p className="mb-1 font-sans text-[9px] tracking-[0.4em] uppercase text-bonitha-gold/50">
              Sri Lanka
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="mb-8 mt-2 block transition-transform duration-500 hover:scale-[1.02] origin-left"
              aria-label="Scroll to top"
            >
              <Image
                src="/logo.svg"
                alt="Salon Bonitha"
                width={400}
                height={133}
                className="w-auto h-24 md:h-40"
              />
            </button>
            <p className="max-w-60 font-sans text-[13px] leading-relaxed text-bonitha-silk/45">
              Sri Lanka&apos;s most celebrated bridal and celebrity salon. Where
              artistry meets legacy, one bride at a time.
            </p>

            <div className="mt-12 max-w-70">
              <h3 className="mb-4 font-sans text-[9.5px] tracking-[0.35em] uppercase text-bonitha-gold">
                The Newsletter
              </h3>
              <form 
                className="group flex items-center border-b border-bonitha-silk/20 pb-3 transition-colors focus-within:border-bonitha-gold hover:border-bonitha-silk/50" 
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full bg-transparent font-sans text-[11px] tracking-[0.2em] text-bonitha-silk placeholder:text-bonitha-silk/30 focus:outline-none"
                />
                <button 
                  type="submit" 
                  className="font-sans text-[10px] tracking-[0.2em] text-bonitha-gold transition-colors hover:text-white" 
                  aria-label="Subscribe"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-8 font-sans text-[9.5px] tracking-[0.35em] uppercase text-bonitha-gold">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s.name}>
                  <Link
                    href={s.href}
                    className="font-sans text-[13px] text-bonitha-silk/45 transition-colors duration-300 hover:text-bonitha-gold"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h3 className="mb-8 font-sans text-[9.5px] tracking-[0.35em] uppercase text-bonitha-gold">
              Discover
            </h3>
            <ul className="space-y-3">
              {DISCOVER.map((d) => (
                <li key={d.name}>
                  <Link
                    href={d.href}
                    className="font-sans text-[13px] text-bonitha-silk/45 transition-colors duration-300 hover:text-bonitha-gold"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h3 className="mb-8 font-sans text-[9.5px] tracking-[0.35em] uppercase text-bonitha-gold">
              Connect
            </h3>

            <div className="mb-10 space-y-5">
              {[
                { label: "Visit",  value: "Colombo 03, Sri Lanka" },
                { label: "Call",   value: "+94 11 234 5678" },
                { label: "Email",  value: "hello@salonbonitha.lk" },
                { label: "Hours",  value: "Tue–Sun, 9 am – 7 pm" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="mb-0.5 font-sans text-[8.5px] tracking-[0.3em] uppercase text-bonitha-gold/45">
                    {label}
                  </p>
                  <p className="font-sans text-[13px] text-bonitha-silk/50">{value}</p>
                </div>
              ))}
            </div>

            <ul className="flex flex-wrap gap-4 mt-4">
              {SOCIALS.map(({ label, href, icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    aria-label={label}
                    className="flex items-center justify-center w-10 h-10 rounded-full border border-bonitha-silk/15 text-bonitha-silk/40 transition-all duration-300 hover:border-bonitha-gold hover:text-bonitha-gold hover:-translate-y-1"
                  >
                    {icon}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-bonitha-silk/8" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-bonitha-silk/25">
            &copy; {new Date().getFullYear()} Salon Bonitha. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((t) => (
              <Link
                key={t}
                href="#"
                className="font-sans text-[9px] tracking-[0.15em] uppercase text-bonitha-silk/25 transition-colors duration-300 hover:text-bonitha-gold/70"
              >
                {t}
              </Link>
            ))}
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 font-sans text-[9px] tracking-[0.2em] uppercase text-bonitha-silk/40 hover:text-bonitha-gold transition-colors duration-300"
          >
            Back to top
            <span className="transition-transform duration-300 group-hover:-translate-y-1">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
