import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import { Cake, Heart, Users, Briefcase, GlassWater, ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Events" };

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Cake, Heart, Users, Briefcase, GlassWater,
  Rings: Heart, // fallback
};

export default function EventsPage() {
  const { events } = siteConfig;

  return (
    <>
      <PageHero
        badge="Events & Celebrations"
        headline={events.headline}
        subheadline={events.subheadline}
      />

      {/* Intro */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#8B6914] text-xs uppercase tracking-[0.2em] font-body">Private Events</span>
              <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2 mb-5">
                Your Special Moments,<br />Our Perfect Setting
              </h2>
              <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mb-6" />
              <p className="text-[#3A3026]/65 font-body leading-relaxed mb-8">{events.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                {events.types.map((type, i) => {
                  const Icon = iconMap[type.icon] || Heart;
                  return (
                    <div key={i} className="flex flex-col items-center text-center p-5 rounded-2xl bg-[#F5EFE0] hover:bg-[#E8D9BB] transition-colors">
                      <div className="w-10 h-10 rounded-full bg-[#8B6914]/10 flex items-center justify-center mb-3">
                        <Icon size={16} className="text-[#8B6914]" />
                      </div>
                      <span className="text-[#1C160E] text-sm font-body font-medium leading-tight">{type.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-4">
                <Link
                  href={events.cta.href}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#8B6914] hover:bg-[#C9A84C] text-white text-sm font-body font-medium rounded-full transition-all duration-300"
                >
                  {events.cta.label}
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <p className="text-[#3A3026]/40 text-xs font-body mt-4">{events.note}</p>
            </div>

            {/* Image */}
            <div className="rounded-3xl overflow-hidden shadow-2xl h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=70"
                alt="Private event setup"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us for events */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[#8B6914] text-xs uppercase tracking-[0.2em] font-body">Why SweetSena?</span>
            <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2">Everything for a Flawless Event</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                number: "01",
                title: "Private & Exclusive",
                desc: "Enjoy the entire space to yourselves. No strangers, no noise from other guests — just your celebration.",
              },
              {
                number: "02",
                title: "Beautiful Interiors",
                desc: "Tastefully decorated suites that serve as a naturally elegant backdrop — minimal decoration needed.",
              },
              {
                number: "03",
                title: "Flexible Catering",
                desc: "Bring your own caterer, use our in-house cook, or self-cater in our fully equipped kitchen.",
              },
            ].map((item) => (
              <div key={item.number} className="bg-white rounded-3xl p-8 shadow-sm">
                <span className="font-display text-5xl text-[#E8D9BB]">{item.number}</span>
                <h3 className="font-display text-xl font-light text-[#1C160E] mt-2 mb-3">{item.title}</h3>
                <p className="text-[#3A3026]/60 text-sm font-body leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
