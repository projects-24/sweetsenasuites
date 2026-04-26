import {
  Wifi, Car, UtensilsCrossed, Wind, Droplets, Shield,
  Tv, Coffee, Sofa, WashingMachine,
} from "lucide-react";
import { amenities } from "@/content";
import SectionHeader from "@/components/ui/SectionHeader";

const ICON_MAP = {
  Wifi, Car, UtensilsCrossed, Wind, Droplets, Shield, Tv, Coffee, Sofa, WashingMachine,
};

export default function Amenities() {
  return (
    <section className="py-24 md:py-32 bg-[#1C160E] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B6914]/40 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#8B6914]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div data-aos="fade-up">
          <SectionHeader
            badge="What's Included"
            headline="Everything You Need, Nothing You Don't"
            subheadline="Every suite comes with a carefully curated set of amenities to make your stay effortless and enjoyable."
            align="center"
            light
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {amenities.map((item, i) => {
            const Icon = ICON_MAP[item.icon] || Wifi;
            return (
              <div key={i}
                data-aos="zoom-in"
                data-aos-delay={`${(i % 5) * 80}`}
                className="group p-5 rounded-2xl border border-white/5 bg-white/3 hover:border-[#8B6914]/40 hover:bg-[#8B6914]/5 transition-all duration-300 flex flex-col items-center text-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#8B6914]/10 flex items-center justify-center group-hover:bg-[#8B6914]/20 transition-colors">
                  <Icon size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-white text-sm font-body font-medium leading-snug mb-1">{item.title}</p>
                  <p className="text-white/35 text-xs font-body leading-relaxed hidden md:block">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
