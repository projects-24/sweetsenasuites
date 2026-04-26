import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { contact, social } from "@/content";

/**
 * QuickContact — a highly visible "how to reach us" bar.
 * Sits just below the photo strip. Visible without scrolling far.
 * Prioritises visual icons so low-literacy users can still tap the right button.
 */
export default function QuickContact() {
  return (
    <section className="bg-[#1C160E] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Label */}
          <div className="text-white/60 text-sm font-body text-center md:text-left">
            <p className="text-[#C9A84C] font-semibold text-base mb-0.5">📞 Get In Touch — We're Here 7 Days a Week</p>
            <p className="text-xs">Book by phone, WhatsApp, or email. No app needed.</p>
          </div>

          {/* Contact actions */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* WhatsApp — biggest and most prominent */}
            <a href={social.whatsapp} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full font-body font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(37,211,102,0.4)]">
              <MessageCircle size={18} fill="white" />
              WhatsApp
            </a>

            {/* Phone 1 */}
            <a href={`tel:${contact.phone1.replace(/\s/g, "")}`}
              className="flex items-center gap-2.5 px-5 py-3.5 border border-white/20 hover:border-[#C9A84C] text-white/80 hover:text-[#C9A84C] rounded-full font-body text-sm transition-all duration-300">
              <Phone size={15} />
              {contact.phone1}
            </a>

            {/* Phone 2 */}
            <a href={`tel:${contact.phone2.replace(/\s/g, "")}`}
              className="flex items-center gap-2.5 px-5 py-3.5 border border-white/20 hover:border-[#C9A84C] text-white/80 hover:text-[#C9A84C] rounded-full font-body text-sm transition-all duration-300">
              <Phone size={15} />
              {contact.phone2}
            </a>

            {/* Email */}
            <a href={`mailto:${contact.email}`}
              className="flex items-center gap-2.5 px-5 py-3.5 border border-white/20 hover:border-[#C9A84C] text-white/80 hover:text-[#C9A84C] rounded-full font-body text-sm transition-all duration-300">
              <Mail size={15} />
              {contact.email}
            </a>
          </div>
        </div>

        {/* Location strip */}
        <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-center gap-2 text-white/35 text-xs font-body text-center">
          <MapPin size={12} />
          <span>{contact.address} · {contact.airportDistance} · {contact.nearbyLandmark}</span>
        </div>
      </div>
    </section>
  );
}
