import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import Hero from "@/components/sections/Hero";
import YoutubeSection from "@/components/sections/YoutubeSection";
import SuitesPreview from "@/components/sections/SuitesPreview";
import Amenities from "@/components/sections/Amenities";
import Testimonials from "@/components/sections/Testimonials";
import Location from "@/components/sections/Location";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <YoutubeSection />
      <SuitesPreview />
      <Amenities />
      <Testimonials />
      <Location />
      <CTABanner />
    </>
  );
}
