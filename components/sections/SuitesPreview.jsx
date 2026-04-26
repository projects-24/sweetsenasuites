'use client';
import Link from "next/link";
import { Check, BedDouble, Users, ArrowRight, MessageCircle } from "lucide-react";
import { suites, social } from "@/content";
import SectionHeader from "@/components/ui/SectionHeader";

export default function SuitesPreview() {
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
            <div key={suite.id}
              className={`group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 ${idx === 1 ? "lg:mt-8" : ""}`}>
              {/* Image — LARGE, dominant */}
              <div className="relative h-96 overflow-hidden bg-[#E8D9BB]">
                <img src={suite.image} alt={suite.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { e.target.src = suite.fallbackImage; }} />
                {/* Gradient for text overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/80 via-[#1C160E]/20 to-transparent" />

                {/* Tag */}
                <div className="absolute top-5 right-5 px-4 py-1.5 bg-[#8B6914] text-white text-xs font-body font-semibold rounded-full tracking-wide shadow-lg">
                  {suite.tag}
                </div>

                {/* Price + name overlaid on image */}
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-display text-3xl font-light text-white mb-1">{suite.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[#C9A84C] font-display text-4xl font-light">${suite.price}</span>
                    <span className="text-white/60 text-sm font-body">/ {suite.priceUnit}</span>
                    <span className="ml-2 text-white/50 text-sm font-body">· {suite.shortDesc}</span>
                  </div>
                </div>
              </div>

              {/* Content below image */}
              <div className="p-8 bg-white">
                {/* Specs */}
                <div className="flex items-center gap-5 mb-5 pb-5 border-b border-[#E8D9BB]">
                  <div className="flex items-center gap-2 text-sm text-[#3A3026]/70 font-body">
                    <BedDouble size={15} className="text-[#8B6914]" />
                    {suite.bedrooms} Bedroom{suite.bedrooms > 1 ? "s" : ""}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#3A3026]/70 font-body">
                    <Users size={15} className="text-[#8B6914]" />
                    Up to {suite.guests} guests
                  </div>
                  <div className="text-sm text-[#3A3026]/60 font-body">{suite.kitchenType}</div>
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
                <div className="flex gap-3 flex-wrap">
                  <Link href="/booking"
                    className="flex-1 text-center py-3.5 bg-[#8B6914] hover:bg-[#C9A84C] text-white text-sm font-body font-semibold rounded-full transition-all duration-300 shadow-md">
                    Book Now
                  </Link>
                  <a href={social.whatsapp} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-body font-semibold rounded-full transition-all duration-300">
                    <MessageCircle size={14} />
                    WhatsApp
                  </a>
                  <Link href={`/suites#${suite.slug}`}
                    className="flex items-center gap-2 px-5 py-3.5 border border-[#E8D9BB] hover:border-[#8B6914] text-[#3A3026] text-sm font-body rounded-full transition-all duration-200 group/btn">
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
