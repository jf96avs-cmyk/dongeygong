import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { DemoSection } from "@/components/demo-section";
import { WhyItMatters } from "@/components/why-it-matters";
import { HowItWorks } from "@/components/how-it-works";
import { RoiSection } from "@/components/roi-section";
import { RoiExamples } from "@/components/roi-examples";
import { IndustriesSection } from "@/components/industries-section";
import { PricingSection } from "@/components/pricing-section";
import { CheckoutSection } from "@/components/checkout-section";
import { ContactFormSection } from "@/components/contact-form-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DemoSection />
        <WhyItMatters />
        <HowItWorks />
        <RoiSection />
        <RoiExamples />
        <IndustriesSection />
        <PricingSection />
        <CheckoutSection />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}
