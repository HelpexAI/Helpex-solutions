import HeroSection from "@/components/HeroSection";
import MetricsBar from "@/components/MetricsBar";
import ShowcaseSection from "@/components/ShowcaseSection";
import HowItWorks from "@/components/HowItWorks";
import PackageGrid from "@/components/PackageGrid";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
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
