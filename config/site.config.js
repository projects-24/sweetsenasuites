// ============================================================
//  SWEETSEN A SUITES — SITE CONFIGURATION
//  Edit this file to update any text, color, or data on the site.
//  No code changes are needed elsewhere.
// ============================================================

export const siteConfig = {
  // ─── Brand ────────────────────────────────────────────────
  brand: {
    name: "SweetSena Suites",
    tagline: "Where Tranquility Meets Timeless Elegance",
    description:
      "Discover a space designed for rest and refined living. At SweetSena Suites, we blend modern comfort with a calm, graceful atmosphere—perfect for business travelers, couples, and anyone seeking a peaceful escape.",
    logo: "/logo.png",
    logoAlt: "SweetSena Suites Logo",
  },

  // ─── Colors (also update assets/styles/globals.css CSS vars) ───
  colors: {
    brand: "#8B6914",
    brandLight: "#C9A84C",
    brandDark: "#5A420A",
    accent: "#1A1A1A",
    accentLight: "#2D2D2D",
    neutralWhite: "#FDFAF5",
    neutral100: "#F5EFE0",
    neutral200: "#E8D9BB",
    neutral800: "#3A3026",
    neutral900: "#1C160E",
  },

  // ─── SEO metadata ─────────────────────────────────────────
  seo: {
    keywords: [
      "SweetSena Suites",
      "hotel Accra",
      "short stay Accra",
      "Spintex Road suites",
      "Airbnb Accra",
      "luxury suites Ghana",
      "executive suite Accra",
    ],
  },

  // ─── EmailJS Configuration ────────────────────────────────
  emailjs: {
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    bookingTemplateId: "YOUR_BOOKING_TEMPLATE_ID",
    contactTemplateId: "YOUR_CONTACT_TEMPLATE_ID",
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  },

  // ─── Navigation ───────────────────────────────────────────
  nav: {
    links: [
      { label: "Home",       href: "/" },
      { label: "Our Suites", href: "/suites" },
      { label: "Gallery",    href: "/gallery" },
      { label: "About Us",   href: "/about" },
      { label: "Events",     href: "/events" },
      { label: "Contact",    href: "/contact" },
    ],
    ctaLabel: "Book Now",
    ctaHref: "/booking",
  },
};
