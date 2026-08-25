import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BestSellers from "@/components/BestSellers";
import CategoryTabs from "@/components/CategoryTabs";
import AboutSection from "@/components/AboutSection";
import FeatureCards from "@/components/FeatureCards";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ScrollFX from "@/components/ScrollFX";

export default function Home() {
  return (
    <>
      <ScrollFX />
      <Navbar />
      <main>
        <Hero />
        <BestSellers />
        <CategoryTabs />
        <AboutSection />
        <FeatureCards />
        <Gallery />
        <Testimonials />
        <Location />
        <CTA />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
