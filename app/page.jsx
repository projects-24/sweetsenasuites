import { siteConfig } from "@/config/site.config";
import Hero from "@/components/sections/Hero";
import PhotoStrip from "@/components/sections/PhotoStrip";
import SuitesPreview from "@/components/sections/SuitesPreview";
import Amenities from "@/components/sections/Amenities";
import Testimonials from "@/components/sections/Testimonials";
import Location from "@/components/sections/Location";
import CTABanner from "@/components/sections/CTABanner";
import YoutubeSection from "@/components/sections/YoutubeSection";
import QuickContact from "@/components/sections/QuickContact";

export const metadata = {
  title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Visual photo strip right after hero — instantly shows it's a hotel */}
      <PhotoStrip />
      {/* Quick contact/book bar */}
      <QuickContact />
      <SuitesPreview />
      <Amenities />
      <YoutubeSection />
      <Testimonials />
      <Location />
      <CTABanner />
    </>
  );
}
