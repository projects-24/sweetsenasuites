import { MapPin, Clock, Plane, Anchor, Phone, Mail } from "lucide-react";
import { contact, hours } from "@/content";
import SectionHeader from "@/components/ui/SectionHeader";

const INFO_ROWS = (c, h) => [
  { icon: MapPin,  label: "Address",        value: c.address },
  { icon: Plane,   label: "From Airport",   value: c.airportDistance },
  { icon: Anchor,  label: "Nearby",         value: c.nearbyLandmark },
  { icon: Clock,   label: "Check-in / out", value: `${h.checkIn} / ${h.checkOut}` },
  { icon: Phone,   label: "Call Us",        value: `${c.phone1}  •  ${c.phone2}`, href: `tel:${c.phone1.replace(/\s/g, "")}` },
  { icon: Mail,    label: "Email",          value: c.email, href: `mailto:${c.email}` },
];

export default function Location() {
  const rows = INFO_ROWS(contact, hours);

  return (
    <section className="py-24 md:py-32 bg-[#FDFAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div data-aos="fade-right">
            <SectionHeader
              badge="Location"
              headline="Perfectly Positioned in Accra"
              subheadline="Tucked away in a serene pocket of Spintex Road — close to everything, yet blissfully calm."
              align="left"
            />
            <div className="space-y-5">
              {rows.map(({ icon: Icon, label, value, href }, i) => (
                <div key={label} className="flex items-start gap-4" data-aos="fade-right" data-aos-delay={`${i * 60}`}>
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
            <a href={contact.googleMapsUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#8B6914] text-white text-sm font-body font-medium rounded-full hover:bg-[#C9A84C] transition-all duration-300">
              <MapPin size={14} /> Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E8D9BB] h-96 lg:h-[480px]" data-aos="fade-left" data-aos-delay="100">
            <iframe
              src={contact.mapEmbed}
              width="100%" height="100%"
              style={{ border: 0 }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SweetSena Suites Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
