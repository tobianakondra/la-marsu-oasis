import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import ServiceTeaser from "@/components/home/ServiceTeaser";
import AboutTeaser from "@/components/home/AboutTeaser";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ServiceTeaser />
        <AboutTeaser />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
