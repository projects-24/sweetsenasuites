'use client'
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import SectionHeader from "@/components/ui/SectionHeader";
import { Check, BedDouble, Users, ArrowRight } from "lucide-react";

export default function SuitesPreview() {
  const { suites } = siteConfig;

  return (
    <section className="py-24 md:py-32 bg-[#FDFAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Accommodation"
          headline="Choose Your Perfect Suite"
          subheadline="Two beautifully designed suite types, each crafted for comfort and refined living."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {suites.map((suite, idx) => (
            <div
              key={suite.id}
              className={`group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                idx === 1 ? "lg:mt-8" : ""
              }`}
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden bg-[#E8D9BB]">
                <img
                  src={suite.image}
                  alt={suite.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-${idx === 0 ? '1631049307264-da0ec9d70304' : '1582719478250-c89cae4dc85b'}?w=800&auto=format&fit=crop&q=60`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/70 via-transparent to-transparent" />

                {/* Tag badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#8B6914] text-white text-xs font-body font-medium rounded-full tracking-wide">
                  {suite.tag}
                </div>

                {/* Price overlay */}
                <div className="absolute bottom-4 left-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[#C9A84C] font-display text-4xl font-light">${suite.price}</span>
                    <span className="text-white/60 text-sm font-body">/ {suite.priceUnit}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 bg-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display text-2xl font-light text-[#1C160E]">{suite.name}</h3>
                    <p className="text-[#8B6914] text-sm font-body mt-0.5">{suite.shortDesc}</p>
                  </div>
                </div>

                {/* Quick specs */}
                <div className="flex items-center gap-5 mb-5 py-4 border-y border-[#E8D9BB]">
                  <div className="flex items-center gap-2 text-sm text-[#3A3026]/60 font-body">
                    <BedDouble size={15} className="text-[#8B6914]" />
                    {suite.bedrooms} Bedroom{suite.bedrooms > 1 ? "s" : ""}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#3A3026]/60 font-body">
                    <Users size={15} className="text-[#8B6914]" />
                    Up to {suite.guests} guests
                  </div>
                  <div className="text-sm text-[#3A3026]/60 font-body">
                    {suite.kitchenType}
                  </div>
                </div>

                {/* Features */}
                <ul className="grid grid-cols-2 gap-2 mb-7">
                  {suite.features.slice(0, 6).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#3A3026]/70 font-body">
                      <Check size={13} className="text-[#8B6914] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link
                    href="/booking"
                    className="flex-1 text-center py-3 bg-[#8B6914] hover:bg-[#C9A84C] text-white text-sm font-body font-medium rounded-full transition-all duration-300"
                  >
                    Book Now
                  </Link>
                  <Link
                    href={`/suites#${suite.slug}`}
                    className="flex items-center gap-2 px-5 py-3 border border-[#E8D9BB] hover:border-[#8B6914] text-[#3A3026] text-sm font-body rounded-full transition-all duration-200 group/btn"
                  >
                    Details
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
