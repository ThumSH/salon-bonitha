import type { Config } from "tailwindcss";

const config: Config = {
content: [
  "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/app/**/*.{js,ts,jsx,tsx,mdx}", // Make sure "src" is at the start!
],
  theme: {
    extend: {
      colors: {
        bonitha: {
          gold: "#D4AF37",      // Signature Sri Lankan Bridal Gold
          ivory: "#F9F6EE",     // Traditional Saree base
          charcoal: "#1A1A1A",  // High-end editorial text
          silk: "#FFFDF5",      // Creamy background
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)"],
        sans: ["var(--font-montserrat)"],
      },
    },
  },
  plugins: [],
};
export default config;