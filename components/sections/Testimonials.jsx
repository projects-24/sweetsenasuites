import { Star } from "lucide-react";
import { testimonials } from "@/content";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#F5EFE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeader
            badge="Guest Reviews"
            headline="What Our Guests Say"
            subheadline="Real experiences from people who've stayed with us. We let their words speak for us."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div key={i}
              data-aos="fade-up"
              data-aos-delay={`${i * 100}`}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-[#E8D9BB]/60 flex flex-col">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={14} className="text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>
              <p className="text-[#3A3026]/70 text-sm font-body leading-relaxed flex-1 mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#E8D9BB]">
                <div className="w-9 h-9 rounded-full bg-[#8B6914]/15 flex items-center justify-center text-[#8B6914] font-display font-light text-base">
                  {t.name.charAt(0)}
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
