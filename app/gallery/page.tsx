import { siteConfig } from "@/config/site.config";
import PageHero from "@/components/ui/PageHero";

export default function GalleryPage() {
  const { gallery, images } = siteConfig;

  return (
    <>
      <PageHero
        badge="Gallery"
        headline={gallery.headline}
        subheadline={gallery.subheadline}
      />

      <section className="py-16 md:py-24 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Masonry grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {images.gallery.map((img, i) => (
              <div
                key={i}
                className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
