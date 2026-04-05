import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import MarqueeTicker from "@/components/landing/MarqueeTicker";
import CourseGrid from "@/components/landing/CourseGrid";
import InstructorStrip from "@/components/landing/InstructorStrip";
import FeaturesSection from "@/components/landing/FeaturesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import PricingSection from "@/components/landing/PricingSection";
import Footer from "@/components/landing/Footer";

function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#0D0F14" }}>
      <Navbar />
      <HeroSection />
      <MarqueeTicker />
      <CourseGrid />
      <InstructorStrip />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <Footer />
    </div>
  );
}

export default Home;
