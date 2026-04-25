"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg = isHome
    ? scrolled
      ? "bg-[#1C160E]/95 backdrop-blur-md shadow-lg"
      : "bg-transparent"
    : "bg-[#1C160E]/95 backdrop-blur-md shadow-lg";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="SweetSena Suites Logo"
              className="h-12 w-auto object-contain"
              onError={(e) => {
                const el = e.target as HTMLImageElement;
                el.style.display = "none";
                const fallback = el.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "flex";
              }}
            />
            <span className="hidden flex-col leading-none" style={{ display: "none" }}>
              <span className="font-display text-2xl font-light text-white tracking-wide">SweetSena</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A84C] font-body font-medium">Suites</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {siteConfig.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-body font-medium tracking-wide transition-colors duration-200 relative group ${
                  pathname === link.href
                    ? "text-[#C9A84C]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-[#C9A84C] transition-all duration-300 ${
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            ))}
          </nav>

          {/* CTA + Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${siteConfig.contact.phone1.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
            >
              <Phone size={14} />
              <span>{siteConfig.contact.phone1}</span>
            </a>
            <Link
              href={siteConfig.nav.ctaHref}
              className="px-6 py-2.5 bg-[#8B6914] hover:bg-[#C9A84C] text-white text-sm font-medium tracking-wide rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]"
            >
              {siteConfig.nav.ctaLabel}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-[#1C160E] border-t border-white/10 px-4 py-6 flex flex-col gap-4">
          {siteConfig.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-base font-body py-2 border-b border-white/5 transition-colors ${
                pathname === link.href ? "text-[#C9A84C]" : "text-white/80 hover:text-[#C9A84C]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={siteConfig.nav.ctaHref}
            onClick={() => setIsOpen(false)}
            className="mt-2 text-center px-6 py-3 bg-[#8B6914] text-white font-medium rounded-full"
          >
            {siteConfig.nav.ctaLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
