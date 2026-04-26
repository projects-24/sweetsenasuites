'use client';
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { images } from "@/content";

const FILTERS = ["All", "Bedroom", "Living Area", "Kitchen", "Bathroom", "Exterior"];

export default function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeFilter === "All"
    ? images.gallery
    : images.gallery.filter((img) => img.category === activeFilter);

  const prev = () => setLightbox((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setLightbox((i) => (i + 1) % filtered.length);

  return (
    <>
      {/* Filter tabs */}
      <section className="sticky top-20 z-30 bg-[#FDFAF5]/95 backdrop-blur-sm border-b border-[#E8D9BB] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                  activeFilter === f ? "bg-[#8B6914] text-white shadow-md" : "bg-[#F5EFE0] text-[#3A3026]/70 hover:bg-[#E8D9BB]"
                }`}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 md:py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((img, i) => (
              <div key={i}
                data-aos="fade-up"
                data-aos-delay={`${(i % 6) * 60}`}
                className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer relative"
                onClick={() => setLightbox(i)}>
                <img src={img.src} alt={img.alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop&q=70"; }} />
                <div className="absolute inset-0 bg-[#1C160E]/0 group-hover:bg-[#1C160E]/30 transition-all duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-body uppercase tracking-widest bg-[#8B6914]/80 px-4 py-2 rounded-full">
                    View
                  </span>
                </div>
                {img.category && (
                  <span className="absolute top-3 left-3 bg-[#8B6914]/90 text-white text-xs font-body px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    {img.category}
                  </span>
                )}
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20 text-[#3A3026]/40 font-body">No photos in this category yet.</div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-[#1C160E]/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all">
            <ChevronLeft size={22} />
          </button>
          <img src={filtered[lightbox]?.src} alt={filtered[lightbox]?.alt}
            className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&auto=format&fit=crop&q=80"; }} />
          <button onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all">
            <ChevronRight size={22} />
          </button>
          <button onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all">
            <X size={18} />
          </button>
          <div className="absolute bottom-4 text-white/40 text-xs font-body tracking-widest">
            {lightbox + 1} / {filtered.length}
          </div>
        </div>
      )}
    </>
  );
}
