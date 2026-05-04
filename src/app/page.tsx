import StickyHeader from "@/components/StickyHeader";
import Hero from "@/components/Hero";
import WhyUs from "@/components/WhyUs";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";

export default function Home() {
  return (
    <>
      <StickyHeader />
      <Hero />
      <WhyUs />
      <Pricing />
      <Testimonials />
      <Gallery />
      <Footer />
      <WhatsAppCTA />
    </>
  );
}
