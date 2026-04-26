'use client';
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { hero, images, social } from "@/content";

export default function Hero() {
  const slides = images.heroSlides;
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setTimeout(() => { setCurrent(index); setIsTransitioning(false); }, 500);
    },
    [isTransitioning]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, slides.length, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, slides.length, goTo]);

  useEffect(() => {
    const interval = setInterval(next, hero.slideInterval);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-[#1C160E]">
      {/* Full-brightness slideshow */}
      {slides.map((slide, i) => (
        <div key={i} className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? (isTransitioning ? 0 : 1) : 0 }}>
          <img src={slide.src} alt={slide.alt}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&auto=format&fit=crop&q=80"; }} />
        </div>
      ))}

      {/* Gradient only at bottom and left for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E] via-[#1C160E]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C160E]/80 via-[#1C160E]/20 to-transparent" />

      {/* Hotel label at top */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B6914] shadow-2xl">
          <span className="text-white text-xs font-body tracking-[0.2em] uppercase font-semibold">
            🏨 Luxury Short-Stay Hotel · Accra, Ghana
          </span>
        </div>
      </div>

      {/* Main content at bottom */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28 pt-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9A84C]/50 bg-[#8B6914]/20 backdrop-blur-sm mb-6">
            <MapPin size={11} className="text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[11px] font-body tracking-[0.22em] uppercase font-medium">{hero.badge}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-light text-white leading-[1.05] mb-5">
            {hero.headline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <em className="font-light italic" style={{ color: "#C9A84C" }}>{line}</em> : line}
              </span>
            ))}
          </h1>

          <p className="font-body text-base md:text-lg text-white/75 max-w-xl leading-relaxed mb-8">
            {hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <Link href={hero.ctaPrimary.href}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-semibold text-sm tracking-wide rounded-full transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(201,168,76,0.5)]">
              {hero.ctaPrimary.label}
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link href={hero.ctaSecondary.href}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-body font-semibold text-sm tracking-wide rounded-full transition-all duration-300 backdrop-blur-sm">
              {hero.ctaSecondary.label}
            </Link>
            <a href={social.whatsapp} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-body font-semibold text-sm rounded-full transition-all duration-300 shadow-xl">
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t border-white/15">
            {hero.stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-display text-3xl font-light text-white">{stat.value}</span>
                <span className="text-white/50 text-[11px] font-body tracking-[0.18em] uppercase mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-10 right-8 z-20 flex items-center gap-3">
        <button onClick={prev} aria-label="Previous" className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/70 transition-all backdrop-blur-sm">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${i === current ? "w-6 h-2 bg-[#C9A84C]" : "w-2 h-2 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
        <button onClick={next} aria-label="Next" className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white/70 transition-all backdrop-blur-sm">
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="absolute bottom-10 left-8 z-20 text-white/40 text-xs font-body tracking-widest">
        {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  );
}
