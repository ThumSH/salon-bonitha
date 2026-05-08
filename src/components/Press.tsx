/* Server component — no interactivity needed */

const PUBLICATIONS = [
  { name: "Vogue India",        detail: "Featured" },
  { name: "Harper's Bazaar",    detail: "Cover Story" },
  { name: "Elle Sri Lanka",     detail: "Beauty Awards" },
  { name: "Sunday Times",       detail: "Sri Lanka" },
  { name: "Daily FT",           detail: "Lifestyle" },
  { name: "Bridal Asia",        detail: "Top Salon" },
] as const;

export function Press() {
  return (
    <section
      className="relative overflow-hidden bg-bonitha-charcoal border-y border-bonitha-gold/12 py-20"
      aria-label="Press recognition"
    >
      <div className="mx-auto max-w-7xl px-8 md:px-14">

        {/* Label */}
        <p className="mb-12 text-center font-sans text-[9px] tracking-[0.55em] uppercase text-bonitha-gold/45">
          As Seen In
        </p>

        {/* Publications grid */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
          {PUBLICATIONS.map(({ name, detail }) => (
            <div
              key={name}
              className="group flex flex-col items-center gap-1.5 text-center"
            >
              <p className="font-serif font-light text-lg tracking-wide text-bonitha-silk/30 group-hover:text-bonitha-gold/60 transition-colors duration-500">
                {name}
              </p>
              <p className="font-sans text-[8px] tracking-[0.28em] uppercase text-bonitha-silk/15 group-hover:text-bonitha-gold/30 transition-colors duration-500">
                {detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
