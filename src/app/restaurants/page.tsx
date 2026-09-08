import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import MetricsBar from "@/components/MetricsBar";
import ShowcaseSection from "@/components/ShowcaseSection";
import HowItWorks from "@/components/HowItWorks";
import PackageGrid from "@/components/PackageGrid";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Restaurant & Cafe Web Development | HelpexAI Solutions",
  description:
    "Bespoke ordering websites, digital QR menus, and direct WhatsApp checkout for restaurants, cafes, and food brands. Zero monthly platform commission.",
};

export default function RestaurantsPage() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <MetricsBar />
      <ShowcaseSection />
      <HowItWorks />
      <PackageGrid />
      <ComparisonMatrix />
      <ContactSection />
    </div>
  );
}
