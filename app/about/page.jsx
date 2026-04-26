import { Heart, Star, Lock, Leaf, Award, Users, Clock, MapPin } from "lucide-react";
import { about } from "@/content";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/sections/CTABanner";

export const metadata = { title: "About Us" };

const ICON_MAP = { Heart, Star, Lock, Leaf };

const STATS = [
  { value: "100%", label: "5-Star Reviews" },
  { value: "2", label: "Suite Types" },
  { value: "24/7", label: "Guest Support" },
  { value: "Accra", label: "Heart of Ghana" },
];

const PROMISES = [
  { icon: Award,  title: "Curated Quality",    desc: "Every detail — from the linens to the lighting — is chosen with intentionality and care." },
  { icon: Users,  title: "Personal Touch",     desc: "We're not a big chain. Every guest is known by name, and every stay is treated as special." },
  { icon: Clock,  title: "Always Available",   desc: "Our team is reachable around the clock. Whatever you need, we're just a message away." },
  { icon: MapPin, title: "Prime Location",     desc: "Situated on Spintex Road with easy access to the airport, beaches, and business districts." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero badge="Our Story" headline={about.headline} subheadline={about.subheadline} />

      {/* Stats band */}
      <section className="bg-[#8B6914] py-10">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s, i) => (
            <div key={i} data-aos="fade-up" data-aos-delay={`${i * 80}`}>
              <p className="font-display text-4xl font-light text-white">{s.value}</p>
              <p className="text-white/60 text-xs font-body uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image collage */}
            <div className="relative h-[500px]" data-aos="fade-right">
              <div className="absolute top-0 left-0 w-[60%] h-[65%] rounded-3xl overflow-hidden shadow-xl">
                <img src={about.collageImages[0].src} alt={about.collageImages[0].alt} className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] h-[60%] rounded-3xl overflow-hidden shadow-xl border-4 border-[#FDFAF5]">
                <img src={about.collageImages[1].src} alt={about.collageImages[1].alt} className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-1/2 right-4 -translate-y-1/2 bg-[#8B6914] text-white p-5 rounded-2xl shadow-xl max-w-[160px] text-center">
                <p className="font-display text-3xl font-light">5★</p>
                <p className="font-body text-xs mt-1 text-white/70 uppercase tracking-wider">Guest Rating</p>
              </div>
            </div>

            {/* Text */}
            <div data-aos="fade-left" data-aos-delay="100">
              <span className="text-[#8B6914] text-xs uppercase tracking-[0.25em] font-body">Who We Are</span>
              <h2 className="font-display text-4xl font-light text-[#1C160E] mt-2 mb-5">
                A Boutique Experience<br />Built on Passion
              </h2>
              <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mb-6" />
              <div className="space-y-4">
                {about.body.map((para, i) => (
                  <p key={i} className="text-[#3A3026]/65 font-body leading-relaxed text-[15px]">{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promises */}
      <section className="py-20 bg-[#1C160E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up">
            <SectionHeader badge="Our Promise" headline="Why Guests Choose Us" subheadline="These are the commitments we make to every single person who walks through our doors." align="center" light />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROMISES.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} data-aos="fade-up" data-aos-delay={`${i * 100}`}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-[#8B6914]/50 hover:bg-white/8 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#8B6914]/20 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-[#C9A84C]" />
                  </div>
                  <h3 className="font-display text-xl font-light text-white mb-3">{p.title}</h3>
                  <p className="text-white/50 text-sm font-body leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F5EFE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up">
            <SectionHeader badge="Our Values" headline="What We Stand For" subheadline="These principles guide everything we do at SweetSena Suites." align="center" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.values.map((val, i) => {
              const Icon = ICON_MAP[val.icon] || Heart;
              return (
                <div key={i} data-aos="zoom-in" data-aos-delay={`${i * 80}`}
                  className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#8B6914]/10 flex items-center justify-center mx-auto mb-5">
                    <Icon size={22} className="text-[#8B6914]" />
                  </div>
                  <h3 className="font-display text-xl font-light text-[#1C160E] mb-3">{val.title}</h3>
                  <p className="text-[#3A3026]/60 text-sm font-body leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder note */}
      <section className="py-20 bg-[#1C160E]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center" data-aos="fade-up">
          <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mx-auto mb-8" />
          <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-6 italic">
            &ldquo;{about.team.headline}&rdquo;
          </h2>
          <p className="text-white/50 font-body leading-relaxed">{about.team.body}</p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
