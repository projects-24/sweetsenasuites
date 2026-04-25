"use client";
import { useState } from "react";
import { siteConfig } from "@/config/site.config";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function FAQsPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        badge="Help Centre"
        headline="Frequently Asked Questions"
        subheadline="Everything you need to know before your stay."
      />

      <section className="py-16 md:py-24 bg-[#FDFAF5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-3">
            {siteConfig.faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-[#E8D9BB] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-7 py-5 text-left group"
                >
                  <span className={`font-body font-medium text-sm leading-snug transition-colors ${open === i ? "text-[#8B6914]" : "text-[#1C160E] group-hover:text-[#8B6914]"}`}>
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#8B6914] shrink-0 ml-4 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-60" : "max-h-0"}`}>
                  <p className="px-7 pb-6 text-[#3A3026]/65 font-body text-sm leading-relaxed border-t border-[#F5EFE0] pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-[#3A3026]/50 font-body text-sm mb-4">Still have questions?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-medium text-sm rounded-full transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
