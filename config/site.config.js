// ============================================================
//  SWEETSEN A SUITES — SITE CONFIGURATION
//  Reconstructed from codebase usage.
// ============================================================

export const siteConfig = {
  brand: {
    name: "SweetSena Suites",
    tagline: "Where Tranquility Meets Timeless Elegance",
    description:
      "Luxury short-stay suites in the heart of Accra, Ghana. Designed for those who appreciate comfort, privacy, and refined living.",
  },

  seo: {
    keywords: [
      "SweetSena Suites",
      "Accra hotel",
      "short stay Accra",
      "Spintex Road accommodation",
      "luxury suites Ghana",
      "furnished apartments Accra",
      "serviced suites Accra",
    ],
  },

  nav: {
    ctaLabel: "Book Your Stay",
    ctaHref: "/booking",
    links: [
      { label: "Home",      href: "/" },
      { label: "Suites",    href: "/suites" },
      { label: "Gallery",   href: "/gallery" },
      { label: "Events",    href: "/events" },
      { label: "About",     href: "/about" },
      { label: "FAQs",      href: "/faqs" },
      { label: "Contact",   href: "/contact" },
    ],
  },

  // EmailJS — fill in your real credentials from emailjs.com
  emailjs: {
    publicKey:         "YOUR_EMAILJS_PUBLIC_KEY",
    serviceId:         "YOUR_EMAILJS_SERVICE_ID",
    bookingTemplateId: "YOUR_EMAILJS_BOOKING_TEMPLATE_ID",
    contactTemplateId: "YOUR_EMAILJS_CONTACT_TEMPLATE_ID",
  },
};
