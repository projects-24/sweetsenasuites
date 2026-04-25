import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site.config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: siteConfig.brand.name,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description,
  keywords: [
    "SweetSena Suites",
    "hotel Accra",
    "short stay Accra",
    "Spintex Road suites",
    "Airbnb Accra",
    "luxury suites Ghana",
    "executive suite Accra",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.brand.name,
    title: siteConfig.brand.name,
    description: siteConfig.brand.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body antialiased bg-[#FDFAF5] text-[#3A3026]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
