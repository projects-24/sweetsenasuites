import { Check, AlertCircle, CreditCard, Coffee } from "lucide-react";
import { policy, hours } from "@/content";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/sections/CTABanner";

export const metadata = { title: "Our Policy" };

function PolicyCard({ icon: Icon, title, children }) {
  return (
    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-[#E8D9BB]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-[#8B6914]/10 flex items-center justify-center">
          <Icon size={18} className="text-[#8B6914]" />
        </div>
        <h2 className="font-display text-2xl font-light text-[#1C160E]">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default function PolicyPage() {
  return (
    <>
      <PageHero
        badge="Policies & Guidelines"
        headline="Our Policy"
        subheadline="Everything you need to know about staying with us — clearly and simply."
      />

      <section className="py-16 md:py-24 bg-[#FDFAF5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">

          {/* Check-in/out */}
          <PolicyCard icon={AlertCircle} title="Check-in & Check-out">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { label: "Check-in Time",  value: hours.checkIn },
                { label: "Check-out Time", value: hours.checkOut },
                { label: "Available",      value: hours.days },
              ].map(({ label, value }) => (
                <div key={label} className="p-5 rounded-2xl bg-[#F5EFE0]">
                  <p className="text-[#3A3026]/40 text-[10px] uppercase tracking-widest font-body mb-1">{label}</p>
                  <p className="text-[#1C160E] font-display text-2xl font-light">{value}</p>
                </div>
              ))}
            </div>
            <p className="text-[#3A3026]/50 text-sm font-body mt-5 leading-relaxed">{hours.note}</p>
          </PolicyCard>

          {/* Cancellation */}
          <PolicyCard icon={AlertCircle} title={policy.cancellation.headline}>
            <div className="space-y-4">
              {[policy.cancellation.deposit, policy.cancellation.refund, policy.cancellation.lastMinute].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#F5EFE0]">
                  <div className="w-6 h-6 rounded-full bg-[#8B6914]/15 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#8B6914] font-body text-xs font-bold">{i + 1}</span>
                  </div>
                  <p className="text-[#3A3026]/70 font-body text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </PolicyCard>

          {/* House Rules */}
          <PolicyCard icon={Check} title="House Rules">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {policy.houseRules.map((rule, i) => (
                <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#F5EFE0]">
                  <Check size={14} className="text-[#8B6914] shrink-0 mt-0.5" />
                  <span className="text-[#3A3026]/70 font-body text-sm">{rule}</span>
                </li>
              ))}
            </ul>
          </PolicyCard>

          {/* Meals */}
          <PolicyCard icon={Coffee} title={policy.meals.headline}>
            <p className="text-[#3A3026]/65 font-body text-sm leading-relaxed">{policy.meals.body}</p>
          </PolicyCard>

          {/* Payment */}
          <PolicyCard icon={CreditCard} title="Payment Methods">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {policy.payment.map((method, i) => (
                <li key={i} className="flex items-center gap-3 p-4 rounded-xl bg-[#F5EFE0]">
                  <Check size={14} className="text-[#8B6914] shrink-0" />
                  <span className="text-[#3A3026]/70 font-body text-sm">{method}</span>
                </li>
              ))}
            </ul>
          </PolicyCard>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
