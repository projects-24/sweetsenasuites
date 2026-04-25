'use client'
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { ArrowRight, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

export default function Hero() {
  const { hero, images } = siteConfig;
  const slides = images.heroSlides;
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setIsTransitioning(false);
    }, 400);
  }, [isTransitioning]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, slides.length, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, slides.length, goTo]);

  useEffect(() => {
    const interval = setInterval(next, hero.slideInterval);
    return () => clearInterval(interval);
  }, [next, hero.slideInterval]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#1C160E]">
      {/* Slideshow Background */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? (isTransitioning ? 0 : 1) : 0 }}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            className="w-full h-full object-cover opacity-45"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1C160E] via-[#2D1F0A]/80 to-[#1C160E]" style={{ opacity: 0.82 }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C160E] via-[#1C160E]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E] via-transparent to-transparent" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}
      />

      {/* Decorative glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,105,20,0.08) 0%, transparent 70%)" }} />
      <div className="absolute right-24 top-1/4 w-px h-64 bg-gradient-to-b from-transparent via-[#8B6914]/30 to-transparent" />
      <div className="absolute right-48 bottom-1/4 w-px h-40 bg-gradient-to-b from-transparent via-[#8B6914]/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Location badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#8B6914]/40 bg-[#8B6914]/10 backdrop-blur-sm mb-8">
            <MapPin size={11} className="text-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[11px] font-body tracking-[0.22em] uppercase font-medium">{hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-light text-white leading-[1.05] mb-6">
            {hero.headline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {i === 1
                  ? <em className="font-light italic" style={{ color: "#C9A84C" }}>{line}</em>
                  : line}
              </span>
            ))}
          </h1>

          {/* Sub */}
          <p className="font-body text-base md:text-lg text-white/55 max-w-xl leading-relaxed mb-10">
            {hero.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link
              href={hero.ctaPrimary.href}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-medium text-sm tracking-wide rounded-full transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(201,168,76,0.35)]"
            >
              {hero.ctaPrimary.label}
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href={hero.ctaSecondary.href}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-white/20 hover:border-white/50 hover:bg-white/5 text-white font-body font-medium text-sm tracking-wide rounded-full transition-all duration-300 backdrop-blur-sm"
            >
              {hero.ctaSecondary.label}
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-x-10 gap-y-5">
            {hero.stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-display text-3xl font-light text-white">{stat.value}</span>
                <span className="text-white/35 text-[11px] font-body tracking-[0.18em] uppercase mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-20 right-8 z-20 flex items-center gap-3">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all backdrop-blur-sm"
        >
          <ChevronLeft size={18} />
        </button>
        {/* Dots */}
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${i === current ? "w-6 h-1.5 bg-[#C9A84C]" : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next slide"
          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all backdrop-blur-sm"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-white" />
        <span className="text-white text-[9px] tracking-[0.35em] uppercase font-body">Scroll</span>
      </div>
    </section>
  );
}
