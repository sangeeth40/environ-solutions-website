import LiquidHero from "@/components/LiquidHero";
import StatsBand from "@/components/StatsBand";
import ServicesPreview from "@/components/ServicesPreview";
import IndustriesMarquee from "@/components/IndustriesMarquee";
import Certifications from "@/components/Certifications";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <LiquidHero />
      <StatsBand />
      <ServicesPreview />
      <IndustriesMarquee />
      <Certifications />
      <CTASection />
    </>
  );
}
