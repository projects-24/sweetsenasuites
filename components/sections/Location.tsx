import { siteConfig } from "@/config/site.config";
import SectionHeader from "@/components/ui/SectionHeader";
import { MapPin, Clock, Plane, Anchor, Phone, Mail } from "lucide-react";

export default function Location() {
  const { contact, hours } = siteConfig;
  return (
    <section className="py-24 md:py-32 bg-[#FDFAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Info */}
          <div>
            <SectionHeader
              badge="Location"
              headline="Perfectly Positioned in Accra"
              subheadline="Tucked away in a serene pocket of Spintex Road — close to everything, yet blissfully calm."
              align="left"
            />

            <div className="space-y-5">
              {[
                { icon: MapPin, label: "Address", value: contact.address },
                { icon: Plane, label: "From Airport", value: contact.airportDistance },
                { icon: Anchor, label: "Nearby", value: contact.nearbyLandmark },
                { icon: Clock, label: "Check-in / out", value: `${hours.checkIn} / ${hours.checkOut}` },
                { icon: Phone, label: "Call Us", value: `${contact.phone1}  •  ${contact.phone2}`, href: `tel:${contact.phone1.replace(/\s/g,"")}` },
                { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#8B6914]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={16} className="text-[#8B6914]" />
                  </div>
                  <div>
                    <p className="text-[#3A3026]/40 text-xs font-body uppercase tracking-widest mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-[#1C160E] font-body text-sm hover:text-[#8B6914] transition-colors">{value}</a>
                    ) : (
                      <p className="text-[#1C160E] font-body text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#8B6914] text-white text-sm font-body font-medium rounded-full hover:bg-[#C9A84C] transition-all duration-300"
            >
              <MapPin size={14} />
              Get Directions
            </a>
          </div>

          {/* Right: Map embed */}
          <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E8D9BB] h-96 lg:h-[480px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127073.89!2d-0.1!3d5.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2d34a55%3A0xb30a9e2ce0dce888!2sSpintex%20Road%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SweetSena Suites Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
