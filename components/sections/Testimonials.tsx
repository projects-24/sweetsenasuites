import { siteConfig } from "@/config/site.config";
import SectionHeader from "@/components/ui/SectionHeader";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#F5EFE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Guest Reviews"
          headline="What Our Guests Say"
          subheadline="Real stories from people who've experienced SweetSena firsthand."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col ${
                i % 2 === 1 ? "lg:mt-6" : ""
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={13} className="fill-[#C9A84C] text-[#C9A84C]" />
                ))}
              </div>

              {/* Quote mark */}
              <div className="font-display text-5xl text-[#E8D9BB] leading-none mb-2 select-none">&ldquo;</div>

              {/* Text */}
              <p className="text-[#3A3026]/70 text-sm font-body leading-relaxed flex-1 mb-5">{t.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-[#E8D9BB] pt-4">
                <div className="w-9 h-9 rounded-full bg-[#8B6914]/10 flex items-center justify-center">
                  <span className="font-display text-[#8B6914] font-medium">{t.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-[#1C160E] text-sm font-body font-medium">{t.name}</p>
                  <p className="text-[#3A3026]/40 text-xs font-body">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
