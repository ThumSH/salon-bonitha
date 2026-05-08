"use client";

import Link from "next/link";

const SERVICES = [
  "Bridal Makeup",
  "Hair Architecture",
  "Saree Draping",
  "Mehndi Artistry",
  "Celebrity Styling",
  "Engagement Looks",
];

const DISCOVER = [
  "Our Story",
  "Gallery",
  "Press & Awards",
  "Testimonials",
  "Gift Vouchers",
];

const SOCIALS = [
  { label: "Instagram",  href: "#" },
  { label: "Facebook",   href: "#" },
  { label: "Pinterest",  href: "#" },
  { label: "WhatsApp",   href: "#" },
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
            <h2 className="mb-6 font-serif text-6xl font-light tracking-[0.12em] text-bonitha-silk">
              BONITHA
            </h2>
            <div className="mb-6 h-px w-12 bg-bonitha-gold" />
            <p className="max-w-[240px] font-sans text-[13px] leading-relaxed text-bonitha-silk/45">
              Sri Lanka&apos;s most celebrated bridal and celebrity salon. Where
              artistry meets legacy, one bride at a time.
            </p>

            <div className="mt-12 max-w-[280px]">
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
                <li key={s}>
                  <Link
                    href="#"
                    className="font-sans text-[13px] text-bonitha-silk/45 transition-colors duration-300 hover:text-bonitha-gold"
                  >
                    {s}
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
                <li key={d}>
                  <Link
                    href="#"
                    className="font-sans text-[13px] text-bonitha-silk/45 transition-colors duration-300 hover:text-bonitha-gold"
                  >
                    {d}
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

            <ul className="flex flex-wrap gap-5">
              {SOCIALS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-sans text-[9.5px] tracking-[0.2em] uppercase text-bonitha-silk/35 transition-colors duration-300 hover:text-bonitha-gold"
                  >
                    {label}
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
