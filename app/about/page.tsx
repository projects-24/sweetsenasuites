import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";
import { Heart, Star, Lock, Leaf } from "lucide-react";

export const metadata: Metadata = { title: "About Us" };

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Heart, Star, Lock, Leaf,
};

export default function AboutPage() {
  const { about } = siteConfig;

  return (
    <>
      <PageHero
        badge="Our Story"
        headline={about.headline}
        subheadline={about.subheadline}
      />

      {/* Story */}
      <section className="py-20 md:py-28 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Images collage */}
            <div className="relative h-[500px]">
              <div className="absolute top-0 left-0 w-[60%] h-[65%] rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop&q=70"
                  alt="Suite interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] h-[60%] rounded-3xl overflow-hidden shadow-xl border-4 border-[#FDFAF5]">
                <img
                  src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=70"
                  alt="Living area"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Accent card */}
              <div className="absolute top-1/2 right-4 -translate-y-1/2 bg-[#8B6914] text-white p-5 rounded-2xl shadow-xl max-w-[160px] text-center">
                <p className="font-display text-3xl font-light">5★</p>
                <p className="font-body text-xs mt-1 text-white/70 uppercase tracking-wider">Guest Rating</p>
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="text-[#8B6914] text-xs uppercase tracking-[0.25em] font-body">Who We Are</span>
              <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2 mb-5">
                A Boutique Experience<br />Built on Passion
              </h2>
              <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mb-6" />
              <div className="space-y-4">
                {about.body.map((para, i) => (
                  <p key={i} className="text-[#3A3026]/65 font-body leading-relaxed text-[15px]">{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Values"
            headline="What We Stand For"
            subheadline="These principles guide everything we do at SweetSena Suites."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.values.map((val, i) => {
              const Icon = iconMap[val.icon] || Heart;
              return (
                <div key={i} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#8B6914]/10 flex items-center justify-center mx-auto mb-5">
                    <Icon size={22} className="text-[#8B6914]" />
                  </div>
                  <h3 className="font-display text-xl font-light text-[#1C160E] mb-3">{val.title}</h3>
                  <p className="text-[#3A3026]/60 text-sm font-body leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team / Founder note */}
      <section className="py-20 bg-[#1C160E]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mx-auto mb-8" />
          <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-6 italic">
            &ldquo;{about.team.headline}&rdquo;
          </h2>
          <p className="text-white/50 font-body leading-relaxed">{about.team.body}</p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
