"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { contact, social } from "@/content";
import Logo from "@/components/ui/Logo";

// SVG social icons (lucide doesn't have Instagram/Facebook/X/YouTube)
function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

function FacebookIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function XIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function YouTubeIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
    </svg>
  );
}

const SOCIAL_LINKS = [
  { href: social => social.instagram, Icon: InstagramIcon, label: "Instagram" },
  { href: social => social.facebook,  Icon: FacebookIcon,  label: "Facebook" },
  { href: social => social.twitter,   Icon: XIcon,         label: "X / Twitter" },
  { href: social => social.youtube,   Icon: YouTubeIcon,   label: "YouTube" },
];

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
    ? scrolled ? "bg-[#1C160E]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
    : "bg-[#1C160E]/95 backdrop-blur-md shadow-lg";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-22 py-3">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Logo height="h-14" />
          </Link>

          {/* Desktop Nav links — larger font */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {siteConfig.nav.links.map((link) => (
              <Link key={link.href} href={link.href}
                className={`text-[15px] xl:text-base font-body font-medium tracking-wide transition-colors duration-200 relative group whitespace-nowrap ${
                  pathname === link.href ? "text-[#C9A84C]" : "text-white/85 hover:text-white"
                }`}>
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#C9A84C] transition-all duration-300 ${
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            ))}
          </nav>

          {/* Right side — social icons + phone + WhatsApp + Book */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            {/* Social media icons */}
            <div className="flex items-center gap-2 pr-3 border-r border-white/15">
              {SOCIAL_LINKS.map(({ href, Icon, label }) => (
                <a key={label}
                  href={href(social)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-[#C9A84C] hover:bg-white/8 transition-all duration-200">
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* Phone */}
            <a href={`tel:${contact.phone1.replace(/\s/g, "")}`}
              className="hidden xl:flex items-center gap-2 text-white/70 hover:text-white text-[14px] transition-colors">
              <Phone size={14} />
              <span className="font-body">{contact.phone1}</span>
            </a>

          
            {/* Book CTA */}
            <Link href={siteConfig.nav.ctaHref}
              className="px-5 py-2.5 bg-[#8B6914] hover:bg-[#C9A84C] text-white text-[14px] font-body font-medium tracking-wide rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]">
              {siteConfig.nav.ctaLabel}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-[#1C160E] border-t border-white/10 px-4 py-6 flex flex-col gap-4">
          {siteConfig.nav.links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}
              className={`text-[15px] font-body py-2 border-b border-white/5 transition-colors ${
                pathname === link.href ? "text-[#C9A84C]" : "text-white/80 hover:text-[#C9A84C]"
              }`}>
              {link.label}
            </Link>
          ))}

          {/* Mobile social icons */}
          <div className="flex items-center gap-4 pt-2 pb-2">
            {SOCIAL_LINKS.map(({ href, Icon, label }) => (
              <a key={label} href={href(social)} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all">
                <Icon size={16} />
              </a>
            ))}
          </div>

          <a href={social.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 text-center px-6 py-3.5 bg-[#25D366] text-white text-[15px] font-body font-medium rounded-full">
            <MessageCircle size={17} /> Chat on WhatsApp
          </a>
          <Link href={siteConfig.nav.ctaHref} onClick={() => setIsOpen(false)}
            className="text-center px-6 py-3.5 bg-[#8B6914] text-white text-[15px] font-body font-medium rounded-full">
            {siteConfig.nav.ctaLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
