"use client";
import { useState, useEffect } from "react";
import { siteConfig } from "@/config/site.config";
import PageHero from "@/components/ui/PageHero";
import { Phone, Mail, CheckCircle } from "lucide-react";

declare global {
  interface Window {
    emailjs: {
      init: (key: string) => void;
      send: (serviceId: string, templateId: string, params: Record<string, string>) => Promise<{ status: number; text: string }>;
    };
  }
}

export default function BookingPage() {
  const { booking, contact, emailjs: ejsConfig } = siteConfig;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    suite: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    inquiryType: "accommodation",
    message: "",
  });

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => {
      window.emailjs.init(ejsConfig.publicKey);
    };
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, [ejsConfig.publicKey]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-[#E8D9BB] bg-white text-[#1C160E] font-body text-sm placeholder:text-[#3A3026]/30 focus:outline-none focus:border-[#8B6914] focus:ring-2 focus:ring-[#8B6914]/10 transition-all";
  const labelClass = "block text-[#3A3026]/60 text-xs uppercase tracking-widest font-body mb-2";

  return (
    <>
      <PageHero
        badge="Reservations"
        headline={booking.headline}
        subheadline={booking.subheadline}
      />

      <section className="py-16 md:py-24 bg-[#FDFAF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-[#1C160E] rounded-3xl p-7 text-white">
                <h3 className="font-display text-2xl font-light mb-5">Prefer to call?</h3>
                <div className="space-y-4">
                  <a href={`tel:${contact.phone1.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/70 hover:text-[#C9A84C] transition-colors group">
                    <Phone size={15} className="text-[#8B6914]" />
                    <span className="font-body text-sm">{contact.phone1}</span>
                  </a>
                  <a href={`tel:${contact.phone2.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/70 hover:text-[#C9A84C] transition-colors group">
                    <Phone size={15} className="text-[#8B6914]" />
                    <span className="font-body text-sm">{contact.phone2}</span>
                  </a>
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-white/70 hover:text-[#C9A84C] transition-colors group">
                    <Mail size={15} className="text-[#8B6914]" />
                    <span className="font-body text-sm">{contact.email}</span>
                  </a>
                </div>
              </div>

              {/* Suite prices */}
              <div className="bg-[#F5EFE0] rounded-3xl p-7">
                <h3 className="font-display text-xl font-light text-[#1C160E] mb-4">Suite Rates</h3>
                {siteConfig.suites.map((s) => (
                  <div key={s.id} className="flex items-center justify-between py-3 border-b border-[#E8D9BB] last:border-0">
                    <span className="text-[#3A3026]/70 font-body text-sm">{s.name}</span>
                    <span className="text-[#8B6914] font-display text-xl font-light">${s.price}<span className="text-[#3A3026]/40 text-xs font-body">/night</span></span>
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
                  <p className="text-[#8B6914] font-body text-sm">
                    Questions? Call us: {contact.phone1}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
                  <h2 className="font-display text-3xl font-light text-[#1C160E] mb-8">Your Details</h2>

                  {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 font-body text-sm">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input required name="name" value={form.name} onChange={handleChange} placeholder="e.g. Abena Mensah" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Phone Number *</label>
                      <input required name="phone" value={form.phone} onChange={handleChange} placeholder="+233 ..." className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Inquiry Type</label>
                      <select name="inquiryType" value={form.inquiryType} onChange={handleChange} className={inputClass}>
                        {booking.inquiryTypes.map((t) => (
                          <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className={labelClass}>Suite *</label>
                      <select required name="suite" value={form.suite} onChange={handleChange} className={inputClass}>
                        <option value="">Select a suite...</option>
                        {booking.suiteOptions.map((s) => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Number of Guests</label>
                      <select name="guests" value={form.guests} onChange={handleChange} className={inputClass}>
                        {["1", "2", "3", "4"].map((n) => (
                          <option key={n} value={n}>{n} guest{parseInt(n) > 1 ? "s" : ""}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Check-in Date *</label>
                      <input required type="date" name="checkIn" value={form.checkIn} onChange={handleChange} className={inputClass} min={new Date().toISOString().split("T")[0]} />
                    </div>
                    <div>
                      <label className={labelClass}>Check-out Date *</label>
                      <input required type="date" name="checkOut" value={form.checkOut} onChange={handleChange} className={inputClass} min={form.checkIn || new Date().toISOString().split("T")[0]} />
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className={labelClass}>Special Requests or Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Any dietary requirements, event details, or special requests..."
                      className={inputClass + " resize-none"}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-medium text-sm rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(201,168,76,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending Request..." : "Submit Booking Request"}
                  </button>

                  <p className="text-center text-[#3A3026]/40 text-xs font-body mt-4">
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
