export const SALON_INFO = {
  name: "Salon Bonitha",
  phone: "+94 11 234 5678",
  whatsapp: "+94771234567",          // WhatsApp number (no spaces/dashes)
  email: "hello@salonbonitha.lk",
  address: "123 Flower Road, Colombo 07, Sri Lanka",
  mapsUrl: "https://maps.google.com/?q=Salon+Bonitha+Colombo",
  hours: {
    weekdays: "Tue – Sat: 9 am – 7 pm",
    weekend:  "Sun: 10 am – 5 pm",
    closed:   "Closed on Mondays",
  },
  socials: {
    instagram: "https://instagram.com/salonbonitha",
    facebook:  "https://facebook.com/salonbonitha",
    pinterest: "#",
  },
};

// ─── Navigation links — matches actual Next.js routes ────────────────────────
export const NAV_LINKS = [
  { label: "Bridal",       href: "/bridal"       },
  { label: "Celebrity",    href: "/celebrity"    },
  { label: "Services",     href: "/services"     },
  { label: "Declarations", href: "/declarations" },
];