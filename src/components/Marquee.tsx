/* Server component — pure CSS animation, zero JS weight */

const WORDS = [
  "Bridal Artistry",
  "·",
  "Celebrity Styling",
  "·",
  "Hair Architecture",
  "·",
  "Saree Draping",
  "·",
  "Mehndi Artistry",
  "·",
  "Kandyan Saree",
  "·",
  "Engagement Looks",
  "·",
  "Sri Lanka",
  "·",
  "Colombo",
  "·",
];

function Track({ reverse = false }: { reverse?: boolean }) {
  const content = (
    <>
      {WORDS.map((w, i) => (
        <span
          key={i}
          className={
            w === "·"
              ? "mx-5 text-bonitha-gold opacity-60"
              : "mx-2 font-sans text-[10.5px] tracking-[0.32em] uppercase"
          }
        >
          {w}
        </span>
      ))}
    </>
  );

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      {/* Two identical copies — the animation scrolls -50 % then loops */}
      <div
        className="flex shrink-0"
        style={{
          animation: `${reverse ? "marquee-reverse" : "marquee"} 38s linear infinite`,
        }}
      >
        <span className="flex items-center">{content}</span>
        <span className="flex items-center">{content}</span>
      </div>
    </div>
  );
}

type Props = {
  /** "light" = alabaster bg / charcoal text  |  "dark" = charcoal bg / silk text */
  theme?: "light" | "dark";
};

export function Marquee({ theme = "light" }: Props) {
  const bg   = theme === "dark" ? "bg-bonitha-charcoal" : "bg-bonitha-smoke";
  const text = theme === "dark" ? "text-bonitha-silk/50" : "text-bonitha-charcoal/50";

  return (
    <div className={`${bg} ${text} overflow-hidden py-5 border-y border-bonitha-gold/15`}>
      <Track />
    </div>
  );
}
