import { HeroSection } from "./components/hero-section";
import { CoreProductsSection } from "./components/core-products-section";
import { CertificationSection } from "./components/certification-section";
import { ProcessSection } from "./components/process-section";
import { ServicesSection } from "./components/services-section";
import { WhyUsSection } from "./components/why-us-section";
import { MarketsSection } from "./components/markets-section";
import { AboutSection } from "./components/about-section";
import { CtaSection } from "./components/cta-section";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CoreProductsSection />
      <CertificationSection />
      <ProcessSection />
      <ServicesSection />
      <WhyUsSection />
      <MarketsSection />
      <AboutSection />
      <CtaSection />
    </>
  );
}
