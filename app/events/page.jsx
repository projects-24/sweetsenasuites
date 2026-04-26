import { ArrowRight, Cake, Heart, Users, Briefcase, GlassWater, CheckCircle, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";
import { events, social, contact } from "@/content";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";

export const metadata = { title: "Events" };

const ICON_MAP = { Cake, Heart, Users, Briefcase, GlassWater, Rings: Heart };

const HOW_IT_WORKS = [
  { step: "01", title: "Reach Out",       desc: "Call, WhatsApp, or email us to tell us about your event — date, guest count, and type of occasion." },
  { step: "02", title: "Plan Together",   desc: "We'll walk you through the space, available options, and help you design the perfect setup." },
  { step: "03", title: "Confirm & Book",  desc: "Secure your date with a simple deposit. We handle the details so you can enjoy the day." },
  { step: "04", title: "Celebrate",       desc: "Arrive and enjoy — our team is on hand to make sure everything goes beautifully." },
];

const INCLUSIONS = [
  "Dedicated event space", "Flexible seating arrangements", "Air conditioning", "High-speed WiFi",
  "On-site parking", "24/7 host support", "Private entry", "Customisable décor options",
];

export default function EventsPage() {
  return (
    <>
      <PageHero badge="Events & Celebrations" headline={events.headline} subheadline={events.subheadline} />

      {/* Event types visual grid */}
      <section className="py-16 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[#3A3026]/50 text-xs font-body uppercase tracking-[0.25em] mb-8" data-aos="fade-up">We Host All Kinds of Occasions</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {events.types.map((type, i) => {
              const Icon = ICON_MAP[type.icon] || Heart;
              return (
                <div key={i} data-aos="zoom-in" data-aos-delay={`${i * 60}`}
                  className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F5EFE0] hover:bg-[#E8D9BB] hover:shadow-md transition-all duration-300 cursor-default">
                  <div className="w-12 h-12 rounded-full bg-[#8B6914]/10 flex items-center justify-center mb-3">
                    <Icon size={18} className="text-[#8B6914]" />
                  </div>
                  <span className="text-[#1C160E] text-sm font-body font-medium leading-tight">{type.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main intro split */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <span className="text-[#8B6914] text-xs uppercase tracking-[0.2em] font-body">Private Events</span>
              <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2 mb-5">
                Your Special Moments,<br />Our Perfect Setting
              </h2>
              <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mb-6" />
              <p className="text-[#3A3026]/65 font-body leading-relaxed mb-8">{events.description}</p>

              {/* What's included */}
              <div className="grid grid-cols-2 gap-2 mb-8">
                {INCLUSIONS.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-[#3A3026]/70 font-body">
                    <CheckCircle size={14} className="text-[#8B6914] shrink-0" /> {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href={events.cta.href}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#8B6914] hover:bg-[#C9A84C] text-white text-sm font-body font-medium rounded-full transition-all duration-300">
                  {events.cta.label}
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <p className="text-[#3A3026]/40 text-xs font-body mt-4">{events.note}</p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl h-[460px]" data-aos="fade-left" data-aos-delay="100">
              <img src={events.image} alt="Private event setup" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-[#1C160E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14" data-aos="fade-up">
            <p className="text-[#C9A84C] text-xs font-body uppercase tracking-[0.25em] mb-2">Simple Process</p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-white">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} data-aos="fade-up" data-aos-delay={`${i * 100}`}
                className="relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#8B6914]/40 transition-all duration-300">
                <span className="font-display text-6xl font-light text-[#8B6914]/20 leading-none block mb-4">{step.step}</span>
                <h3 className="font-display text-xl font-light text-white mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm font-body leading-relaxed">{step.desc}</p>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 text-[#8B6914]/30 text-xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14" data-aos="fade-up">
            <span className="text-[#8B6914] text-xs uppercase tracking-[0.2em] font-body">Why SweetSena?</span>
            <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2">Everything for a Flawless Event</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.whyUs.map((item, i) => (
              <div key={item.number} data-aos="fade-up" data-aos-delay={`${i * 100}`}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300">
                <span className="font-display text-5xl text-[#E8D9BB]">{item.number}</span>
                <h3 className="font-display text-xl font-light text-[#1C160E] mt-2 mb-3">{item.title}</h3>
                <p className="text-[#3A3026]/60 text-sm font-body leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick contact for events */}
      <section className="py-14 bg-[#8B6914]">
        <div className="max-w-3xl mx-auto px-4 text-center" data-aos="zoom-in">
          <h3 className="font-display text-3xl font-light text-white mb-3">Ready to Plan Your Event?</h3>
          <p className="text-white/70 font-body text-sm mb-7">Get in touch and let's make it unforgettable.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={social.whatsapp} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3.5 bg-[#25D366] text-white font-body font-semibold text-sm rounded-full hover:bg-[#1ebe5d] transition-all">
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a href={`tel:${contact.phone1.replace(/\s/g,"")}`}
              className="flex items-center gap-2 px-7 py-3.5 bg-white text-[#8B6914] font-body font-semibold text-sm rounded-full hover:bg-[#F5EFE0] transition-all">
              <Phone size={15} /> {contact.phone1}
            </a>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
