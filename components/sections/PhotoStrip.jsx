'use client';
import Link from "next/link";
import { images } from "@/content";

const fallbacks = [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&auto=format&fit=crop&q=70",
];

const labels = ["Bedroom", "Living Area", "Bathroom", "Kitchen", "Balcony"];

export default function PhotoStrip() {
  const photos = images.gallery.slice(0, 5);

  return (
    <section className="bg-[#FDFAF5] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6" data-aos="fade-up">
          <div>
            <p className="text-[#8B6914] text-xs font-body uppercase tracking-[0.25em] mb-1">Inside Our Hotel</p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-[#1C160E]">See Where You'll Stay</h2>
          </div>
          <Link href="/gallery"
            className="hidden sm:inline-flex items-center gap-2 text-[#8B6914] hover:text-[#C9A84C] text-sm font-body font-medium transition-colors underline underline-offset-4">
            View All Photos →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 h-[420px] md:h-[500px]">
          {/* Large left */}
          <div className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl group" data-aos="fade-right" data-aos-delay="0">
            <img src={photos[0]?.src || fallbacks[0]} alt={photos[0]?.alt || "Suite bedroom"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.target.src = fallbacks[0]; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/50 to-transparent" />
            <span className="absolute bottom-4 left-4 bg-[#8B6914] text-white text-xs font-body px-3 py-1.5 rounded-full font-semibold">{labels[0]}</span>
          </div>

          {[1, 2, 3].map((idx) => (
            <div key={idx} className="relative overflow-hidden rounded-2xl group" data-aos="fade-left" data-aos-delay={`${idx * 100}`}>
              <img src={photos[idx]?.src || fallbacks[idx]} alt={photos[idx]?.alt || labels[idx]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => { e.target.src = fallbacks[idx]; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/40 to-transparent" />
              <span className="absolute bottom-3 left-3 bg-[#8B6914] text-white text-xs font-body px-2.5 py-1 rounded-full font-semibold">{labels[idx]}</span>
            </div>
          ))}

          {/* +10 tile */}
          <div className="relative overflow-hidden rounded-2xl group" data-aos="fade-left" data-aos-delay="400">
            <img src={photos[4]?.src || fallbacks[4]} alt="More photos"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.target.src = fallbacks[4]; }} />
            <div className="absolute inset-0 bg-[#1C160E]/60 flex flex-col items-center justify-center">
              <Link href="/gallery" className="text-white font-body font-semibold text-sm text-center flex flex-col items-center gap-2">
                <span className="text-3xl font-display font-light">+10</span>
                <span className="tracking-wider text-xs uppercase">More Photos</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-5 sm:hidden">
          <Link href="/gallery" className="text-[#8B6914] text-sm font-body font-medium underline underline-offset-4">View All Photos →</Link>
        </div>
      </div>
    </section>
  );
}
