import GalleryClient from "@/components/sections/GalleryClient";
import PageHero from "@/components/ui/PageHero";
import { gallery } from "@/content";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero badge="Gallery" headline={gallery.headline} subheadline={gallery.subheadline} />
      <GalleryClient />
    </>
  );
}
