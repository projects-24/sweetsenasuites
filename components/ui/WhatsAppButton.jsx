'use client';
import { MessageCircle } from "lucide-react";
import { social, contact } from "@/content";

/**
 * Floating WhatsApp button — visible on all pages.
 * Pulses gently to draw attention.
 */
export default function WhatsAppButton() {
  return (
    <a
      href={social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3"
    >
      {/* Tooltip label */}
      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#1C160E] text-white text-xs font-body px-3 py-2 rounded-full whitespace-nowrap shadow-lg">
        Chat on WhatsApp
      </span>

      {/* Button */}
      <div className="relative w-14 h-14 bg-[#25D366] hover:bg-[#1ebe5d] rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110">
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <MessageCircle size={26} className="text-white relative z-10" fill="white" />
      </div>
    </a>
  );
}
