import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import SuiteImage from "@/components/ui/SuiteImage";
import { Check, BedDouble, Users, ChefHat, Sofa, Bath } from "lucide-react";

export const metadata: Metadata = { title: "Our Suites" };

export default function SuitesPage() {
  const { suites } = siteConfig;

  return (
    <>
      <PageHero
        badge="Accommodation"
        headline="Our Suites"
        subheadline="Two distinct suite experiences — both designed to feel like home."
      />

      <section className="py-20 md:py-28 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {suites.map((suite, idx) => (
            <div
              key={suite.id}
              id={suite.slug}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                idx % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Image */}
              <div className={`relative rounded-3xl overflow-hidden shadow-2xl h-[420px] md:h-[500px] ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <SuiteImage
                  src={suite.image}
                  alt={suite.name}
                  fallbackSrc={`https://images.unsplash.com/photo-${idx === 0 ? '1631049307264-da0ec9d70304' : '1582719478250-c89cae4dc85b'}?w=900&auto=format&fit=crop&q=70`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/50 to-transparent" />
                <div className="absolute top-5 left-5 px-4 py-1.5 bg-[#8B6914] text-white text-xs font-body rounded-full">
                  {suite.tag}
                </div>
                <div className="absolute bottom-5 left-5">
                  <span className="font-display text-5xl font-light text-white">${suite.price}</span>
                  <span className="text-white/60 text-sm font-body ml-1">/ {suite.priceUnit}</span>
                </div>
              </div>

              {/* Content */}
              <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-[#8B6914] text-xs uppercase tracking-[0.2em] font-body">{suite.tag}</span>
                <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2 mb-4">{suite.name}</h2>
                <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mb-6" />
                <p className="text-[#3A3026]/65 font-body leading-relaxed mb-8">{suite.description}</p>

                {/* Key specs */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: BedDouble, label: "Bedrooms", value: `${suite.bedrooms} Bedroom${suite.bedrooms > 1 ? "s" : ""}` },
                    { icon: Users, label: "Guests", value: `Up to ${suite.guests} guests` },
                    { icon: ChefHat, label: "Kitchen", value: suite.kitchenType },
                    { icon: Sofa, label: "Living Area", value: suite.livingType },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3 p-4 rounded-2xl bg-[#F5EFE0]">
                      <Icon size={16} className="text-[#8B6914] shrink-0" />
                      <div>
                        <p className="text-[#3A3026]/40 text-[10px] uppercase tracking-wider font-body">{label}</p>
                        <p className="text-[#1C160E] text-sm font-body font-medium">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="mb-8">
                  <p className="text-[#1C160E] text-xs uppercase tracking-[0.15em] font-body mb-3">What&apos;s included</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {suite.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[#3A3026]/65 font-body">
                        <Check size={13} className="text-[#8B6914] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Book */}
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-medium text-sm rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(201,168,76,0.3)]"
                >
                  Book the {suite.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
