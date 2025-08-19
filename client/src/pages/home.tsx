import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ServicesGrid from "@/components/services-grid";
import ServiceDetails from "@/components/service-details";
import ImageGallery from "@/components/image-gallery";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesGrid />
        <ServiceDetails />
        <ImageGallery />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
