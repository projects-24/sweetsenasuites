# SweetSena Suites — Website

A modern, full-featured Next.js 14 website for SweetSena Suites, Accra, Ghana.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
senasuites/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage
│   ├── suites/page.tsx     # Our Suites
│   ├── gallery/page.tsx    # Gallery
│   ├── about/page.tsx      # About Us
│   ├── events/page.tsx     # Events
│   ├── booking/page.tsx    # Booking Form
│   ├── contact/page.tsx    # Contact
│   ├── faqs/page.tsx       # FAQs
│   ├── policy/page.tsx     # Our Policy
│   ├── globals.css         # Design system & global styles
│   └── layout.tsx          # Root layout
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky navigation bar
│   │   └── Footer.tsx      # Site footer
│   ├── sections/
│   │   ├── Hero.tsx        # Homepage hero
│   │   ├── SuitesPreview.tsx
│   │   ├── Amenities.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Location.tsx
│   │   └── CTABanner.tsx
│   └── ui/
│       ├── SectionHeader.tsx
│       └── PageHero.tsx
│
├── config/
│   └── site.config.ts      ⭐ MAIN CONFIG — edit all text & colors here
│
└── public/
    └── images/             # Add your actual photos here
```

---

## ⚙️ Customisation Guide

### Change ANY text, price, or content
Edit **`config/site.config.ts`** — this is the single source of truth. No other files need touching.

```ts
// Example: change suite price
suites: [
  {
    price: 50,  // ← change this
    ...
  }
]
```

### Change colours
In `config/site.config.ts`, update the `colors` section, then apply the same values in `app/globals.css` under `:root {}`.

```css
:root {
  --color-brand: #8B6914;      /* ← main gold colour */
  --color-brand-light: #C9A84C;
  ...
}
```

---

## 🖼️ Adding Real Photos

Replace placeholder images in `public/images/` with your actual photos:

| File | Used For |
|------|----------|
| `hero-bg.jpg` | Homepage hero background |
| `standard-suite.jpg` | Standard Suite card |
| `executive-suite.jpg` | Executive Suite card |

Recommended sizes:
- `hero-bg.jpg` → 1920×1080px minimum
- Suite images → 1200×800px

For the gallery, update the `galleryImages` array at the top of `app/gallery/page.tsx`.

---

## 📧 Booking Form / Contact Form

The forms currently simulate submission. To connect to a real backend:

1. **Email via Resend / Nodemailer**: Create `app/api/contact/route.ts` and `app/api/booking/route.ts`
2. **WhatsApp**: Forms can be redirected to `https://wa.me/233536959113?text=...`
3. **Formspree**: Replace the `handleSubmit` with a fetch to your Formspree endpoint

---

## 🌐 Deployment

### Deploy to Vercel (recommended — free)
```bash
npm install -g vercel
vercel
```

### Build for production
```bash
npm run build
npm start
```

---

## 🎨 Design System

- **Display Font**: Cormorant Garamond (elegant serif)
- **Body Font**: DM Sans (clean, modern)
- **Primary Colour**: Deep Gold `#8B6914`
- **Background**: Warm off-white `#FDFAF5`
- **Dark**: Rich espresso `#1C160E`

---

## 📞 Support

For any customisation needs, reach out to your developer.

Built with ❤️ for SweetSena Suites, Accra, Ghana.
