"use client";
import { useState, useEffect } from "react";
import { Phone, Mail, CheckCircle, Check, BedDouble, Users, ChefHat } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { booking, contact, suites } from "@/content";
import PageHero from "@/components/ui/PageHero";
import { Input, Select, Textarea } from "@/components/ui/Inputs";
import Button from "@/components/ui/Button";

// Visual suite selector card
function SuiteCard({ suite, selected, onSelect }) {
  const priceLabel = `${suite.currency} ${suite.price}`;

  return (
    <button
      type="button"
      onClick={() => onSelect(suite.id)}
      className={`relative w-full text-left rounded-2xl overflow-hidden border-2 transition-all duration-300 group focus:outline-none ${
        selected
          ? "border-[#8B6914] shadow-[0_0_0_4px_rgba(139,105,20,0.15)]"
          : "border-[#E8D9BB] hover:border-[#C9A84C]/60 hover:shadow-md"
      }`}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-[#E8D9BB]">
        <img
          src={suite.image}
          alt={suite.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = suite.fallbackImage; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/70 to-transparent" />

        {/* Tag */}
        {suite.tag && (
          <span className="absolute top-3 left-3 bg-[#8B6914] text-white text-[11px] font-body px-2.5 py-1 rounded-full font-semibold">
            {suite.tag}
          </span>
        )}

        {/* Selected checkmark */}
        {selected && (
          <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#8B6914] flex items-center justify-center shadow-lg">
            <Check size={14} className="text-white" strokeWidth={3} />
          </div>
        )}

        {/* Price on image */}
        <div className="absolute bottom-3 left-3">
          <span className="font-display text-3xl font-light text-white">{priceLabel}</span>
          <span className="text-white/60 text-xs font-body ml-1">/ {suite.priceUnit}</span>
        </div>
      </div>

      {/* Content */}
      <div className={`p-4 transition-colors ${selected ? "bg-[#8B6914]/5" : "bg-white"}`}>
        <h3 className="font-display text-lg font-light text-[#1C160E] mb-2">{suite.name}</h3>
        <p className="text-[#3A3026]/60 text-xs font-body leading-relaxed mb-3">{suite.shortDesc}</p>

        {/* Quick specs */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#3A3026]/60 font-body">
          <span className="flex items-center gap-1.5"><BedDouble size={12} className="text-[#8B6914]" /> {suite.bedrooms} Beds</span>
          <span className="flex items-center gap-1.5"><Users size={12} className="text-[#8B6914]" /> {suite.guests} Guests</span>
          <span className="flex items-center gap-1.5"><ChefHat size={12} className="text-[#8B6914]" /> {suite.kitchenType}</span>
        </div>

        {/* Top features */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {suite.features.slice(0, 4).map((f) => (
            <span key={f} className="text-[10px] font-body bg-[#F5EFE0] text-[#3A3026]/60 px-2 py-0.5 rounded-full">{f}</span>
          ))}
        </div>
      </div>

      {/* Selected bar at bottom */}
      {selected && (
        <div className="h-1 bg-[#8B6914] w-full" />
      )}
    </button>
  );
}

export default function BookingPage() {
  const ejsConfig = siteConfig.emailjs;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", suite: "",
    checkIn: "", checkOut: "", guests: "1",
    inquiryType: "accommodation", message: "",
  });

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => window.emailjs.init(ejsConfig.publicKey);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, [ejsConfig.publicKey]);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSuiteSelect = (suiteId) => setForm((prev) => ({ ...prev, suite: suiteId }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.suite) { setError("Please select a suite to continue."); return; }
    setLoading(true);
    setError("");
    try {
      await window.emailjs.send(ejsConfig.serviceId, ejsConfig.bookingTemplateId, {
        from_name: form.name,
        from_email: form.email,
        phone: form.phone,
        suite: form.suite,
        check_in: form.checkIn,
        check_out: form.checkOut,
        guests: form.guests,
        inquiry_type: form.inquiryType,
        message: form.message || "No additional requests.",
        to_email: contact.email,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setError("Failed to send your request. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  const guestOptions = ["1", "2", "3", "4"].map((n) => ({ value: n, label: `${n} guest${parseInt(n) > 1 ? "s" : ""}` }));

  return (
    <>
      <PageHero badge="Reservations" headline={booking.headline} subheadline={booking.subheadline} />

      <section className="py-16 md:py-24 bg-[#FDFAF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-[#1C160E] rounded-3xl p-7 text-white">
                <h3 className="font-display text-2xl font-light mb-5">Prefer to call?</h3>
                <div className="space-y-4">
                  <a href={`tel:${contact.phone1.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/70 hover:text-[#C9A84C] transition-colors">
                    <Phone size={15} className="text-[#8B6914]" />
                    <span className="font-body text-sm">{contact.phone1}</span>
                  </a>
                  <a href={`tel:${contact.phone2.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/70 hover:text-[#C9A84C] transition-colors">
                    <Phone size={15} className="text-[#8B6914]" />
                    <span className="font-body text-sm">{contact.phone2}</span>
                  </a>
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-white/70 hover:text-[#C9A84C] transition-colors">
                    <Mail size={15} className="text-[#8B6914]" />
                    <span className="font-body text-sm">{contact.email}</span>
                  </a>
                </div>
              </div>

              <div className="bg-[#F5EFE0] rounded-3xl p-7">
                <h3 className="font-display text-xl font-light text-[#1C160E] mb-4">Suite Rates</h3>
                {suites.map((s) => (
                  <div key={s.id} className="flex items-center justify-between py-3 border-b border-[#E8D9BB] last:border-0">
                    <span className="text-[#3A3026]/70 font-body text-sm">{s.name}</span>
                    <span className="text-[#8B6914] font-display text-xl font-light">
                      {s.currency} {s.price}<span className="text-[#3A3026]/40 text-xs font-body">/night</span>
                    </span>
                  </div>
                ))}
                <p className="text-[#3A3026]/40 text-xs font-body mt-3 leading-relaxed">{booking.note}</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-20 gap-6">
                  <div className="w-20 h-20 rounded-full bg-[#8B6914]/10 flex items-center justify-center">
                    <CheckCircle size={36} className="text-[#8B6914]" />
                  </div>
                  <h3 className="font-display text-3xl text-[#1C160E]">Booking Request Sent!</h3>
                  <p className="text-[#3A3026]/60 font-body max-w-sm">
                    Thank you, <strong>{form.name}</strong>. We&apos;ll confirm your reservation within a few hours via email or phone.
                  </p>
                  <p className="text-[#8B6914] font-body text-sm">Questions? Call us: {contact.phone1}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-sm space-y-8">

                  {/* Step 1 — Suite selector */}
                  <div>
                    <h2 className="font-display text-2xl font-light text-[#1C160E] mb-1">
                      Step 1 — Choose Your Suite
                    </h2>
                    <p className="text-[#3A3026]/50 text-sm font-body mb-5">Tap the suite you'd like to book</p>

                    {error && error.includes("suite") && (
                      <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 font-body text-sm">{error}</div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {suites.map((suite) => (
                        <SuiteCard
                          key={suite.id}
                          suite={suite}
                          selected={form.suite === suite.id}
                          onSelect={handleSuiteSelect}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#E8D9BB]" />

                  {/* Step 2 — Personal details */}
                  <div>
                    <h2 className="font-display text-2xl font-light text-[#1C160E] mb-1">Step 2 — Your Details</h2>
                    <p className="text-[#3A3026]/50 text-sm font-body mb-5">Tell us a little about yourself</p>

                    {error && !error.includes("suite") && (
                      <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 font-body text-sm">{error}</div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Input label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Abena Mensah" required />
                      <Input label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
                      <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} placeholder="+233 ..." required />
                      <Select label="Inquiry Type" name="inquiryType" value={form.inquiryType} onChange={handleChange} options={booking.inquiryTypes} />
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#E8D9BB]" />

                  {/* Step 3 — Dates */}
                  <div>
                    <h2 className="font-display text-2xl font-light text-[#1C160E] mb-1">Step 3 — Dates & Guests</h2>
                    <p className="text-[#3A3026]/50 text-sm font-body mb-5">When would you like to stay?</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <Input label="Check-in Date" name="checkIn" type="date" value={form.checkIn} onChange={handleChange} required min={new Date().toISOString().split("T")[0]} />
                      <Input label="Check-out Date" name="checkOut" type="date" value={form.checkOut} onChange={handleChange} required min={form.checkIn || new Date().toISOString().split("T")[0]} />
                      <Select label="Number of Guests" name="guests" value={form.guests} onChange={handleChange} options={guestOptions} />
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#E8D9BB]" />

                  {/* Step 4 — Message */}
                  <div>
                    <h2 className="font-display text-2xl font-light text-[#1C160E] mb-1">Step 4 — Any Requests?</h2>
                    <p className="text-[#3A3026]/50 text-sm font-body mb-5">Optional — special requests, event details, dietary needs</p>
                    <Textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="e.g. Early check-in, extra towels, celebrating an anniversary..."
                    />
                  </div>

                  <Button type="submit" disabled={loading} className="w-full py-4 justify-center text-base">
                    {loading ? "Sending Request..." : "Submit Booking Request"}
                  </Button>

                  <p className="text-center text-[#3A3026]/40 text-xs font-body">
                    We&apos;ll confirm within a few hours. A 50% deposit secures your reservation.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
