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

  // ─── Colors (also update globals.css CSS vars to match) ───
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

  // ─── Images ───────────────────────────────────────────────
  // All images are /images/1.webp through /images/15.webp
  images: {
    // Hero slideshow — 4 images cycling through
    heroSlides: [
      { src: "/images/1.webp",  alt: "SweetSena Suites — luxurious suite interior" },
      { src: "/images/2.webp",  alt: "SweetSena Suites — elegant bedroom" },
      { src: "/images/3.webp",  alt: "SweetSena Suites — cozy living area" },
      { src: "/images/4.webp",  alt: "SweetSena Suites — private balcony" },
    ],

    // Suite images (set by user)
    standardSuite: "/suite/standard.webp",
    executiveSuite: "/suite/executive.webp",

    // Gallery — all 15 images, no categories
    gallery: [
      { src: "/images/1.webp",  alt: "SweetSena Suites interior" },
      { src: "/images/2.webp",  alt: "Elegant bedroom" },
      { src: "/images/3.webp",  alt: "Spacious living area" },
      { src: "/images/4.webp",  alt: "Private balcony" },
      { src: "/images/5.webp",  alt: "Suite bathroom" },
      { src: "/images/6.webp",  alt: "Fully equipped kitchen" },
      { src: "/images/7.webp",  alt: "Cozy bedroom" },
      { src: "/images/8.webp",  alt: "Lounge area" },
      { src: "/images/9.webp",  alt: "Suite details" },
      { src: "/images/10.webp", alt: "Outdoor area" },
      { src: "/images/11.webp", alt: "Bedroom view" },
      { src: "/images/12.webp", alt: "Kitchen details" },
      { src: "/images/13.webp", alt: "Living space" },
      { src: "/images/14.webp", alt: "Property exterior" },
      { src: "/images/15.webp", alt: "Suite ambiance" },
    ],
  },

  // ─── YouTube Video (shown after hero) ────────────────────
  youtube: {
    videoId: "",
    headline: "Experience SweetSena Suites",
    subheadline: "Take a virtual tour of our beautifully designed suites in the heart of Accra.",
  },

  // ─── EmailJS Configuration ────────────────────────────────
  emailjs: {
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    bookingTemplateId: "YOUR_BOOKING_TEMPLATE_ID",
    contactTemplateId: "YOUR_CONTACT_TEMPLATE_ID",
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  },

  // ─── Contact & Location ───────────────────────────────────
  contact: {
    address: "Afotey Agbo Street, Spintex Road, Accra, Ghana",
    addressShort: "Spintex Road, Accra",
    phone1: "+233 536 959 113",
    phone2: "+233 201 924 092",
    email: "hello@senasuites.com",
    googleMapsUrl: "https://maps.google.com/?q=Spintex+Road+Accra+Ghana",
    airportDistance: "~25 minutes from Kotoka International Airport",
    nearbyLandmark: "Close to Tema Harbour",
  },

  // ─── Working Hours ────────────────────────────────────────
  hours: {
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    days: "Monday – Sunday",
    note: "Early check-in or late check-out available on request (subject to availability)",
  },

  // ─── Social Links ─────────────────────────────────────────
  social: {
    instagram: "https://www.instagram.com/ss_suites/",
    facebook: "https://web.facebook.com/profile.php?id=61586583312788",
    twitter: "https://x.com/SweetSenaSuites",
    youtube: "https://www.youtube.com/@SweetSenaSuites",
    whatsapp: "https://wa.me/233536959113",
  },

  // ─── Navigation ───────────────────────────────────────────
  nav: {
    links: [
      { label: "Home",      href: "/" },
      { label: "Our Suites",href: "/suites" },
      { label: "Gallery",   href: "/gallery" },
      { label: "About Us",  href: "/about" },
      { label: "Events",    href: "/events" },
      { label: "Contact",   href: "/contact" },
    ],
    ctaLabel: "Book Now",
    ctaHref: "/booking",
  },

  // ─── Hero Section ─────────────────────────────────────────
  hero: {
    headline: "Where Tranquility Meets\nTimeless Elegance",
    subheadline:
      "Experience luxury short-stay suites in the heart of Accra. Designed for those who appreciate comfort, privacy, and refined living.",
    ctaPrimary:   { label: "Explore Suites",  href: "/suites" },
    ctaSecondary: { label: "Book Your Stay",  href: "/booking" },
    badge: "Accra's Premier Short-Stay Suites",
    stats: [
      { value: "2",     label: "Suite Types" },
      { value: "24/7",  label: "Security & Support" },
      { value: "5★",    label: "Guest Experience" },
      { value: "25min", label: "From KIA Airport" },
    ],
    slideInterval: 5000,
  },

  // ─── Suites ───────────────────────────────────────────────
  suites: [
    {
      id: "standard",
      name: "Standard Suite",
      slug: "standard-suite",
      price: 50,
      priceUnit: "night",
      currency: "USD",
      shortDesc: "Comfortable, affordable luxury for smart travellers",
      description:
        "Our Standard Suite offers the perfect blend of comfort and value. Featuring two spacious bedrooms, air conditioning, ensuite bathrooms, and access to a shared fully-furnished kitchen and living area — everything you need for a relaxing and productive stay.",
      bedrooms: 2,
      bathrooms: 2,
      guests: 4,
      kitchenType: "Shared Kitchen",
      livingType: "Shared Living Area",
      tag: "Best Value",
      image: "/suite/standard.webp",
      features: [
        "2 Spacious Bedrooms",
        "Ensuite Bathrooms",
        "Shared Fully-Equipped Kitchen",
        "Shared Living Area",
        "Air Conditioning",
        "Free High-Speed Wi-Fi",
        "Smart TV",
        "Iron & Toiletries",
        "Daily Housekeeping",
        "Free Secure Parking",
      ],
    },
    {
      id: "executive",
      name: "Executive Suite",
      slug: "executive-suite",
      price: 60,
      priceUnit: "night",
      currency: "USD",
      shortDesc: "Private luxury for a truly elevated experience",
      description:
        "The Executive Suite is a self-contained sanctuary of comfort. Enjoy a private bedroom, elegant interiors, your own fully-equipped kitchen, private living area, private washrooms, and a private balcony — all designed to make you feel at home in total privacy.",
      bedrooms: 1,
      bathrooms: 1,
      guests: 2,
      kitchenType: "Private Kitchen",
      livingType: "Private Living Area",
      tag: "Most Popular",
      image: "/suite/executive.webp",
      features: [
        "1 Private Bedroom",
        "Private En-Suite Bathroom",
        "Private Fully-Equipped Kitchen",
        "Private Living Area",
        "Private Balcony / Terrace",
        "Air Conditioning",
        "Free High-Speed Wi-Fi",
        "Smart TV",
        "Washing Machine",
        "Iron & Premium Toiletries",
        "Daily Housekeeping",
        "Free Secure Parking",
      ],
    },
  ],

  // ─── Amenities ────────────────────────────────────────────
  amenities: [
    { icon: "Wifi",            title: "Free High-Speed Wi-Fi",   desc: "Stay connected with complimentary fast Wi-Fi in every suite and common area." },
    { icon: "Car",             title: "Free Secure Parking",     desc: "On-site gated parking available for all guests at no extra cost." },
    { icon: "UtensilsCrossed", title: "Fully Equipped Kitchen",  desc: "Cook your own meals with our fully furnished kitchens stocked with essentials." },
    { icon: "Wind",            title: "Air Conditioning",        desc: "Climate-controlled rooms for ultimate comfort whatever the weather." },
    { icon: "Droplets",        title: "Hot Water",               desc: "Premium bathrooms with 24-hour hot water supply and quality toiletries." },
    { icon: "Shield",          title: "24/7 Security",           desc: "Round-the-clock security personnel, CCTV, and gated entry for your peace of mind." },
    { icon: "Tv",              title: "Smart TV",                desc: "Enjoy streaming and entertainment on Smart TVs in every suite." },
    { icon: "Coffee",          title: "Breakfast on Request",    desc: "Freshly prepared breakfast by our in-house caterer, available with 24hrs notice." },
    { icon: "WashingMachine",  title: "Laundry Service",         desc: "In-unit washing machine available in select suites. Laundry service available." },
    { icon: "Sofa",            title: "Elegant Interiors",       desc: "Tastefully furnished spaces that feel like a boutique hotel and a home." },
  ],

  // ─── About ────────────────────────────────────────────────
  about: {
    headline: "More Than Just a Place to Stay",
    subheadline: "A Home Where Comfort, Calm & Convenience Meet",
    body: [
      "At SweetSena Suites, we offer more than just a place to stay — we provide a home where comfort, calm, and convenience truly meet. Tucked away in a serene area near Spintex Road and close to the bustling Tema Harbour, our beautifully furnished suites are designed for both short visits and extended stays.",
      "Whether you're a solo traveller, a couple seeking peace, a family on vacation, or a professional on assignment, SweetSena creates the ideal environment for rest and productivity. Each suite is tastefully designed with fully equipped kitchens, spacious living areas, cozy bedrooms, and access to fast, reliable Wi-Fi.",
      "With a strong focus on cleanliness, privacy, and guest satisfaction, we provide 24/7 support and security to make your stay stress-free. Our team is passionate about hospitality and takes pride in making every guest feel welcomed, heard, and cared for.",
    ],
    values: [
      { icon: "Heart", title: "Genuine Hospitality", desc: "We treat every guest like family. Our team goes above and beyond to make you feel at home." },
      { icon: "Star",  title: "Exceptional Quality", desc: "From linens to amenities, every detail is chosen to deliver a premium experience." },
      { icon: "Lock",  title: "Safety & Privacy",    desc: "Your security and privacy are paramount. We operate a safe, gated, CCTV-monitored property." },
      { icon: "Leaf",  title: "Peaceful Environment",desc: "Located in a calm neighbourhood, we offer a true sanctuary away from city noise." },
    ],
    team: {
      headline: "Built on a Passion for Hospitality",
      body: "SweetSena Suites was founded with a simple vision: to create a space in Accra where every guest feels genuinely at home. We combine the personal warmth of Ghanaian hospitality with the standards of a boutique hotel.",
    },
  },

  // ─── Events ───────────────────────────────────────────────
  events: {
    headline: "Host Your Next Event With Us",
    subheadline: "Intimate, Elegant & Unforgettable",
    description:
      "Our beautifully designed suites and communal spaces make the perfect setting for private events. Whether you're celebrating a milestone birthday, planning a romantic engagement, or hosting a small wedding, SweetSena offers a cozy, luxurious, and private venue that your guests will love.",
    types: [
      { icon: "Cake",        label: "Birthday Celebrations" },
      { icon: "Heart",       label: "Engagements & Proposals" },
      { icon: "Rings",       label: "Intimate Weddings" },
      { icon: "Users",       label: "Family Gatherings" },
      { icon: "Briefcase",   label: "Corporate Retreats" },
      { icon: "GlassWater",  label: "Private Dinners" },
    ],
    cta: { label: "Enquire About Events", href: "/contact" },
    note: "All event requests are handled personally. Contact us for custom packages and pricing.",
  },

  // ─── Testimonials ─────────────────────────────────────────
  testimonials: [
    { name: "Abena M.",   location: "Kumasi, Ghana",   rating: 5, text: "Absolutely loved my stay at SweetSena! The suite was spotless, beautifully furnished, and the team was incredibly helpful. Will definitely be back." },
    { name: "James K.",   location: "London, UK",       rating: 5, text: "I travel to Accra frequently for work and SweetSena is now my go-to. The Executive Suite felt like a home — private, quiet, and fully equipped. Brilliant." },
    { name: "Ama & Kofi", location: "Accra, Ghana",    rating: 5, text: "We spent our anniversary weekend here and it was magical. The balcony is lovely, the decor is stunning, and the staff made us feel so special." },
    { name: "Priya R.",   location: "Lagos, Nigeria",  rating: 5, text: "The Standard Suite accommodated my whole family perfectly. Spacious, clean, and great value. The kitchen was a lifesaver for our kids. Highly recommend!" },
  ],

  // ─── Policy ───────────────────────────────────────────────
  policy: {
    cancellation: {
      headline: "Cancellation Policy",
      deposit: "A 50% deposit is required at the time of booking.",
      refund: "Cancellations made 48 hours or more before arrival are eligible for a refund (minus admin fees).",
      lastMinute: "Last-minute cancellations may not be refunded, but can be rescheduled upon request.",
    },
    houseRules: [
      "No smoking inside the suites",
      "No loud music or parties without prior approval",
      "Quiet hours: 10:00 PM to 7:00 AM",
      "All guests must be registered at check-in",
      "No pets allowed",
      "Any damages must be reported and may incur charges",
    ],
    meals: {
      headline: "Meals & Breakfast",
      body: "Breakfast is available on request (included for stays of 7 nights or more). Prepared by our in-house caterer and must be requested 24 hours in advance. All suites include a private kitchen for self-catering.",
    },
    payment: [
      "Mobile Money (MTN, Vodafone, AirtelTigo)",
      "Ecobank Pay / ExpressPay",
      "Cash or card payments on arrival",
      "Bank transfers for long-term stays",
    ],
  },

  // ─── FAQ ──────────────────────────────────────────────────
  faqs: [
    { question: "What are the check-in and check-out times?",  answer: "Check-in is at 2:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, depending on availability." },
    { question: "What payment methods are accepted?",           answer: "We accept Mobile Money (MTN, Vodafone, AirtelTigo), Ecobank Pay, ExpressPay, cash or card on arrival, and bank transfers for longer stays." },
    { question: "Is breakfast included?",                       answer: "Breakfast is available on request. For stays of 7 nights or more, it is included. Please request 24 hours in advance as it is freshly prepared by our in-house caterer." },
    { question: "Is there free parking?",                       answer: "Yes, we provide complimentary, secure on-site parking for all guests." },
    { question: "Is Wi-Fi available?",                          answer: "Yes, free high-speed Wi-Fi is available throughout all suites and common areas." },
    { question: "Is the property secure?",                      answer: "Absolutely. The premises feature 24/7 security personnel, CCTV cameras in public areas, and a secure gated entry." },
    { question: "Can I book for events or celebrations?",       answer: "Yes! We host private events including birthdays, engagements, intimate weddings, and more. Contact us to discuss a custom package." },
    { question: "How far is the property from the airport?",    answer: "We are approximately 25 minutes from Kotoka International Airport, located on Spintex Road in Accra." },
    { question: "Is cleaning service provided?",                answer: "Yes. Housekeeping is available daily. For longer stays, we offer regular cleaning and linen changes. Additional cleaning can be requested." },
  ],

  // ─── Gallery ──────────────────────────────────────────────
  gallery: {
    headline: "A Glimpse Into Your Stay",
    subheadline:
      "Step into the comfort, beauty, and serenity of SweetSena Suites. From elegant bedrooms to serene outdoor spaces — every corner is designed to delight.",
  },

  // ─── Booking ──────────────────────────────────────────────
  booking: {
    headline: "Reserve Your Suite",
    subheadline:
      "Book directly with us for the best rates and a personal touch. We'll confirm your reservation within a few hours.",
    note: "You won't be charged until we confirm your booking. A 50% deposit is required to secure your reservation.",
    suiteOptions: [
      { value: "standard",  label: "Standard Suite — $50/night" },
      { value: "executive", label: "Executive Suite — $60/night" },
    ],
    inquiryTypes: [
      { value: "accommodation", label: "Accommodation / Suite Stay" },
      { value: "event",         label: "Event Hosting" },
      { value: "long-stay",     label: "Long-Term Stay (7+ nights)" },
      { value: "other",         label: "General Inquiry" },
    ],
  },

  // ─── CTA Banner ───────────────────────────────────────────
  cta: {
    headline: "Ready for Your Perfect Stay?",
    body: "Book directly with us for the best rates and a personalised experience. We're available 7 days a week.",
    primaryBtn:   { label: "Book Your Stay", href: "/booking" },
    secondaryBtn: { label: "Contact Us",     href: "/contact" },
  },

  // ─── Footer ───────────────────────────────────────────────
  footer: {
    tagline: "Comfort and Elegance — For You, Your Family & Friends.",
    copyright: `© ${new Date().getFullYear()} SweetSena Suites. All rights reserved.`,
    links: [
      { label: "Our Suites", href: "/suites" },
      { label: "Gallery",    href: "/gallery" },
      { label: "Events",     href: "/events" },
      { label: "About Us",   href: "/about" },
      { label: "Our Policy", href: "/policy" },
      { label: "FAQs",       href: "/faqs" },
      { label: "Contact",    href: "/contact" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
