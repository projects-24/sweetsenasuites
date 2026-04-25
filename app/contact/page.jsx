"use client";
import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, MessageCircle, CheckCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { contact, social } from "@/content";
import PageHero from "@/components/ui/PageHero";
import { Input, Textarea } from "@/components/ui/Inputs";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const ejsConfig = siteConfig.emailjs;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => window.emailjs.init(ejsConfig.publicKey);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, [ejsConfig.publicKey]);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await window.emailjs.send(ejsConfig.serviceId, ejsConfig.contactTemplateId, {
        from_name: form.name,
        from_email: form.email,
        phone: form.phone || "Not provided",
        subject: form.subject || "General Inquiry",
        message: form.message,
        to_email: contact.email,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setError("Failed to send your message. Please try again or reach us directly.");
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    { href: social.instagram, icon: Instagram, label: "Instagram" },
    { href: social.facebook,  icon: Facebook,  label: "Facebook" },
    { href: social.twitter,   icon: Twitter,   label: "Twitter" },
  ];

  return (
    <>
      <PageHero badge="Get in Touch" headline="Contact Us" subheadline="We'd love to hear from you. Reach out and we'll respond promptly." />

      <section className="py-16 md:py-24 bg-[#FDFAF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-[#1C160E] rounded-3xl p-7 text-white">
                <h3 className="font-display text-2xl font-light mb-6">Get in Touch</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-[#C9A84C] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-wider mb-0.5">Address</p>
                      <p className="text-white/70 text-sm font-body leading-relaxed">{contact.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={16} className="text-[#C9A84C] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-wider mb-0.5">Phone</p>
                      <a href={`tel:${contact.phone1.replace(/\s/g, "")}`} className="text-white/70 hover:text-[#C9A84C] text-sm font-body block">{contact.phone1}</a>
                      <a href={`tel:${contact.phone2.replace(/\s/g, "")}`} className="text-white/70 hover:text-[#C9A84C] text-sm font-body block">{contact.phone2}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={16} className="text-[#C9A84C] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-wider mb-0.5">Email</p>
                      <a href={`mailto:${contact.email}`} className="text-white/70 hover:text-[#C9A84C] text-sm font-body">{contact.email}</a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-[#25D366] text-white font-body font-medium text-sm hover:bg-[#1da851] transition-colors shadow-lg"
              >
                <MessageCircle size={17} />
                Chat on WhatsApp
              </a>

              <div className="bg-[#F5EFE0] rounded-3xl p-7">
                <h4 className="font-body text-xs uppercase tracking-[0.2em] text-[#8B6914] mb-4">Follow Us</h4>
                <div className="flex gap-3">
                  {socialLinks.map(({ href, icon: Icon, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                      className="w-10 h-10 rounded-full bg-white border border-[#E8D9BB] flex items-center justify-center text-[#3A3026]/50 hover:text-[#8B6914] hover:border-[#8B6914] transition-all">
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-20 gap-5">
                  <div className="w-20 h-20 rounded-full bg-[#8B6914]/10 flex items-center justify-center">
                    <CheckCircle size={36} className="text-[#8B6914]" />
                  </div>
                  <h3 className="font-display text-3xl text-[#1C160E]">Message Received!</h3>
                  <p className="text-[#3A3026]/60 font-body max-w-sm">Thanks for reaching out, {form.name}. We&apos;ll get back to you very soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
                  <h2 className="font-display text-3xl font-light text-[#1C160E] mb-8">Send a Message</h2>

                  {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 font-body text-sm">{error}</div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <Input label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                    <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
                    <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+233 ..." />
                    <Input label="Subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Booking, events, question..." />
                  </div>

                  <div className="mb-8">
                    <Textarea label="Message" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us how we can help..." required />
                  </div>

                  <Button type="submit" disabled={loading} className="w-full py-4 justify-center">
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <div className="h-80">
        <iframe
          src={contact.mapEmbed}
          width="100%" height="100%" style={{ border: 0 }}
          allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          title="SweetSena Suites Location"
        />
      </div>
    </>
  );
}
