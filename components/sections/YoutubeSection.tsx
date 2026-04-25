import { siteConfig } from "@/config/site.config";
import { Play } from "lucide-react";

export default function YoutubeSection() {
  const { youtube } = siteConfig;

  if (!youtube.videoId || youtube.videoId === "VIDEO_ID") {
    return null; // Hide section if no video ID is set yet
  }

  return (
    <section className="py-16 md:py-24 bg-[#1C160E]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#8B6914]/40 bg-[#8B6914]/10 mb-5">
            <Play size={11} className="text-[#C9A84C] fill-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[11px] font-body tracking-[0.22em] uppercase font-medium">Virtual Tour</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-4">
            {youtube.headline}
          </h2>
          <p className="text-white/50 font-body text-base max-w-xl mx-auto">
            {youtube.subheadline}
          </p>
        </div>

        {/* Video embed */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/60" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${youtube.videoId}?rel=0&modestbranding=1`}
            title={youtube.headline}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
