import "@/assets/styles/globals.css";
import { siteConfig } from "@/config/site.config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata = {
  title: {
    default: siteConfig.brand.name,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    type: "website",
    siteName: siteConfig.brand.name,
    title: siteConfig.brand.name,
    description: siteConfig.brand.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body antialiased bg-[#FDFAF5] text-[#3A3026]">
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* Floating WhatsApp — visible on every page */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
