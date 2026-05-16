import Link from "next/link";
import { Check, BedDouble, Users, ChefHat, Sofa, Bath } from "lucide-react";
import { suites } from "@/content";
import PageHero from "@/components/ui/PageHero";
import SuiteImage from "@/components/ui/SuiteImage";
import CTABanner from "@/components/sections/CTABanner";

export const metadata = { title: "Our Suites" };

function SuiteSpec({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#F5EFE0]">
      <Icon size={16} className="text-[#8B6914] shrink-0" />
      <div>
        <p className="text-[#3A3026]/40 text-[10px] uppercase tracking-wider font-body">{label}</p>
        <p className="text-[#1C160E] text-sm font-body font-medium">{value}</p>
      </div>
    </div>
  );
}

const DETAIL_ICON_MAP = { BedDouble, Users, ChefHat, Sofa, Bath };

// Visual comparison table
const COMPARE_ROWS = [
  { label: "Bedrooms",    render: (s) => `${s.bedrooms} Bedroom${s.bedrooms > 1 ? "s" : ""}` },
  { label: "Max Guests",  render: (s) => `${s.guests} Guests` },
  { label: "Kitchen",     render: (s) => s.kitchenType },
  { label: "Living Area", render: (s) => s.livingType },
  { label: "Price / Night", render: (s) => `${s.currency} ${s.price}` },
];

export default function SuitesPage() {
  return (
    <>
      <PageHero
        badge="Accommodation"
        headline="Our Suites"
        subheadline="Two distinct suite experiences — both designed to feel like home."
      />

      {/* Suite details */}
      <section className="py-20 md:py-28 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
          {suites.map((suite, idx) => (
            <div key={suite.id} id={suite.slug}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
              {/* Image */}
              <div
                data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
                className={`relative rounded-3xl overflow-hidden shadow-2xl h-[420px] md:h-[520px] ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <SuiteImage src={suite.image} alt={suite.name} fallbackSrc={suite.fallbackImage} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/50 to-transparent" />
                {suite.tag && (
                  <div className="absolute top-5 left-5 px-4 py-1.5 bg-[#8B6914] text-white text-xs font-body rounded-full">{suite.tag}</div>
                )}
                <div className="absolute bottom-5 left-5">
                  <span className="font-display text-5xl font-light text-white">{suite.currency} {suite.price}</span>
                  <span className="text-white/60 text-sm font-body ml-1">/ {suite.priceUnit}</span>
                </div>
              </div>

              {/* Content */}
              <div className={idx % 2 === 1 ? "lg:order-1" : ""} data-aos={idx % 2 === 0 ? "fade-left" : "fade-right"} data-aos-delay="100">
                {suite.tag && (
                  <span className="text-[#8B6914] text-xs uppercase tracking-[0.2em] font-body">{suite.tag}</span>
                )}
                <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2 mb-4">{suite.name}</h2>
                <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mb-6" />
                <p className="text-[#3A3026]/65 font-body leading-relaxed mb-8">{suite.description}</p>

                <div className="mb-8">
                  <p className="text-[#1C160E] text-xs uppercase tracking-[0.15em] font-body mb-3">Suite Details</p>
                  <div className={`grid grid-cols-1 ${suite.details?.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"} gap-4`}>
                    {suite.details.map((detail) => {
                      const Icon = DETAIL_ICON_MAP[detail.icon] || Check;
                      return (
                        <SuiteSpec key={detail.value} icon={Icon} label={detail.label} value={detail.value} />
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8">
                  <p className="text-[#1C160E] text-xs uppercase tracking-[0.15em] font-body mb-3">What&apos;s included</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {suite.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[#3A3026]/65 font-body">
                        <Check size={13} className="text-[#8B6914] shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link href="/booking"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-medium text-sm rounded-full transition-all duration-300 shadow-lg">
                    Book the {suite.name}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <p className="text-[#8B6914] text-xs font-body uppercase tracking-[0.25em] mb-2">Side by Side</p>
            <h2 className="font-display text-3xl font-light text-[#1C160E]">Compare Our Suites</h2>
          </div>
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="100">
            {/* Header */}
            <div className="grid grid-cols-3 bg-[#1C160E] px-6 py-4">
              <div />
              {suites.map((s) => (
                <div key={s.id} className="text-center">
                  <p className="font-display text-lg font-light text-white">{s.name}</p>
                  {s.tag && <p className="text-[#C9A84C] text-xs font-body">{s.tag}</p>}
                </div>
              ))}
            </div>
            {/* Rows */}
            {COMPARE_ROWS.map((row, i) => (
              <div key={row.label}
                className={`grid grid-cols-3 px-6 py-4 border-b border-[#E8D9BB] last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-[#FDFAF5]"}`}>
                <p className="text-[#3A3026]/60 text-sm font-body font-medium">{row.label}</p>
                {suites.map((s) => (
                  <p key={s.id} className="text-center text-[#1C160E] text-sm font-body font-semibold">
                    {row.render(s)}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-12 bg-[#FDFAF5] border-t border-[#E8D9BB]">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-8 text-center" data-aos="fade-up">
          {[
            { emoji: "🌙", label: "Flexible Check-in" },
            { emoji: "🔒", label: "Private & Secure" },
            { emoji: "🍽️", label: "Full Kitchen" },
            { emoji: "📶", label: "High-Speed WiFi" },
            { emoji: "🚗", label: "Free Parking" },
            { emoji: "❄️", label: "Air Conditioning" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2">
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-xs font-body text-[#3A3026]/60 uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
