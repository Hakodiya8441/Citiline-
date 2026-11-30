import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./hero-overrides.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollObserver from "@/components/ScrollObserver";
import BgParticles from "@/components/BgParticles";
import CustomCursor from "@/components/CustomCursor";
import LeadPopup from "@/components/LeadPopup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Citiline Technologies Pvt. Ltd. | IT & Consulting",
  description: "Built on trust, driven by innovation. We are your dedicated technology partner.",
  other: {
    "facebook-domain-verification": "pm9p2pvww9dxt5i236d2mweg547f0q",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BgParticles />
        <CustomCursor />
        <ScrollObserver />
        <Navbar />
        {children}
        <Footer />
        <LeadPopup />
      </body>
    </html>
  );
}
