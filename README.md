# SweetSena Suites — Web (JSX)

A modular Next.js 14 (App Router) project for SweetSena Suites, refactored from TypeScript to JSX with a clean, maintainable structure.

---

## 📁 Project Structure

```
senasuites-web/
├── app/                        # Next.js App Router pages
│   ├── layout.jsx              # Root layout (Navbar + Footer)
│   ├── page.jsx                # Home page
│   ├── not-found.jsx           # 404 page
│   ├── about/page.jsx
│   ├── booking/page.jsx
│   ├── contact/page.jsx
│   ├── events/page.jsx
│   ├── faqs/page.jsx
│   ├── gallery/page.jsx
│   ├── policy/page.jsx
│   └── suites/page.jsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Sticky responsive navbar
│   │   └── Footer.jsx          # Full footer with links + socials
│   ├── sections/               # Full-width page sections
│   │   ├── Hero.jsx            # Slideshow hero
│   │   ├── SuitesPreview.jsx   # Suite cards
│   │   ├── Amenities.jsx       # Amenities grid
│   │   ├── Testimonials.jsx    # Guest reviews
│   │   ├── Location.jsx        # Map + contact info
│   │   ├── CTABanner.jsx       # Call-to-action strip
│   │   └── YoutubeSection.jsx  # YouTube embed
│   └── ui/                     # Reusable UI primitives
│       ├── Button.jsx          # Branded button (href or onClick)
│       ├── Inputs.jsx          # Input, Select, Textarea
│       ├── SectionHeader.jsx   # Badge + headline + divider
│       ├── PageHero.jsx        # Inner page hero header
│       ├── SuiteImage.jsx      # Image with fallback
│       └── Logo.jsx            # Logo with text fallback
│
├── config/
│   └── site.config.js          # ⚙️  Nav, brand, EmailJS, SEO config
│
├── content/
│   └── index.js                # 📝 ALL text, images & data (edit here!)
│
├── assets/
│   └── styles/
│       └── globals.css         # Tailwind + CSS variables + fonts
│
├── public/                     # Static assets (add your images here)
│   ├── logo.png
│   ├── images/1.webp … 15.webp
│   └── suite/
│       ├── standard.webp
│       └── executive.webp
│
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── jsconfig.json               # Path alias: @/ → root
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ✏️ Editing Content

**All text, images, data and copy** lives in one place:

```
content/index.js
```

Edit that file to update anything — hero text, suite prices, amenities, FAQs, testimonials, contact info, social links, gallery images, etc. No JSX changes needed.

**Site-level config** (nav links, EmailJS keys, brand name, SEO) lives in:

```
config/site.config.js
```

---

## 📧 Setting Up EmailJS (Booking & Contact Forms)

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Set up an Email Service and two templates: one for bookings, one for contact
3. In `config/site.config.js`, fill in:

```js
emailjs: {
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  bookingTemplateId: "YOUR_BOOKING_TEMPLATE_ID",
  contactTemplateId: "YOUR_CONTACT_TEMPLATE_ID",
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
},
```

---

## 🖼️ Adding Images

Place your images in the `public/` folder:

- `/public/logo.png` — site logo
- `/public/images/1.webp` … `15.webp` — hero slides + gallery
- `/public/suite/standard.webp` — Standard Suite photo
- `/public/suite/executive.webp` — Executive Suite photo

Image paths are configured in `content/index.js` under the `images` export.

---

## 🎨 Colours & Fonts

CSS variables are defined in `assets/styles/globals.css`. The Tailwind theme extends them in `tailwind.config.js`. To change the brand colour, update both files and `config/site.config.js`.

---

## 📦 Build for Production

```bash
npm run build
npm run start
```
