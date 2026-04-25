'use client';
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export default function Footer() {
  return (
    <footer className="bg-[#1C160E] text-white">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#8B6914] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logo.png"
                alt="SweetSena Suites Logo"
                className="h-14 w-auto object-contain brightness-0 invert"
                onError={(e) => {
                  const el = e.target as HTMLImageElement;
                  el.style.display = "none";
                }}
              />
              <div style={{ display: "none" }}>
                <span className="font-display text-3xl font-light text-white">SweetSena</span>
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#C9A84C] font-body mt-0.5">Suites</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 font-body">
              {siteConfig.footer.tagline}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { href: siteConfig.social.instagram, icon: Instagram, label: "Instagram" },
                { href: siteConfig.social.facebook, icon: Facebook, label: "Facebook" },
                { href: siteConfig.social.twitter, icon: Twitter, label: "Twitter" },
                { href: siteConfig.social.youtube, icon: Youtube, label: "YouTube" },
                { href: siteConfig.social.whatsapp, icon: MessageCircle, label: "WhatsApp" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {siteConfig.footer.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-white text-sm font-body transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-[#8B6914] group-hover:w-5 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#8B6914] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm font-body leading-relaxed">{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#8B6914] shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <a href={`tel:${siteConfig.contact.phone1.replace(/\s/g,"")}`} className="text-white/50 hover:text-white text-sm font-body transition-colors">
                    {siteConfig.contact.phone1}
                  </a>
                  <a href={`tel:${siteConfig.contact.phone2.replace(/\s/g,"")}`} className="text-white/50 hover:text-white text-sm font-body transition-colors">
                    {siteConfig.contact.phone2}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-[#8B6914] shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="text-white/50 hover:text-white text-sm font-body transition-colors">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-5">Stay Info</h4>
            <div className="space-y-3 mb-6">
              <div className="text-sm font-body">
                <span className="text-white/30 block text-xs uppercase tracking-wider mb-1">Check-in</span>
                <span className="text-white/70">{siteConfig.hours.checkIn}</span>
              </div>
              <div className="text-sm font-body">
                <span className="text-white/30 block text-xs uppercase tracking-wider mb-1">Check-out</span>
                <span className="text-white/70">{siteConfig.hours.checkOut}</span>
              </div>
              <div className="text-sm font-body">
                <span className="text-white/30 block text-xs uppercase tracking-wider mb-1">Open</span>
                <span className="text-white/70">{siteConfig.hours.days}</span>
              </div>
              <p className="text-white/30 text-xs font-body leading-relaxed pt-1">{siteConfig.hours.note}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-body">{siteConfig.footer.copyright}</p>
          <p className="text-white/20 text-xs font-body">Designed with care for SweetSena Suites</p>
        </div>
      </div>
    </footer>
  );
}
