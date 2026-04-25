import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  const { cta } = siteConfig;
  return (
    <section className="py-24 bg-gradient-to-br from-[#8B6914] via-[#6B5010] to-[#1C160E] relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-black/20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-4xl md:text-6xl font-light text-white mb-6 leading-tight">
          {cta.headline}
        </h2>
        <p className="text-white/60 font-body text-base md:text-lg mb-10 max-w-lg mx-auto">
          {cta.body}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={cta.primaryBtn.href}
            className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-white text-[#8B6914] font-body font-semibold text-sm rounded-full hover:bg-[#F5EFE0] transition-all duration-300 shadow-xl"
          >
            {cta.primaryBtn.label}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href={cta.secondaryBtn.href}
            className="inline-flex items-center justify-center gap-3 px-10 py-4 border border-white/30 text-white font-body font-medium text-sm rounded-full hover:border-white/60 hover:bg-white/10 transition-all duration-300"
          >
            {cta.secondaryBtn.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
