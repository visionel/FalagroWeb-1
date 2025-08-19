import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import BikeConfigurator from "@/components/bike-configurator";
import ModernProducts from "@/components/modern-products";
import ZubehoerSection from "@/components/zubehoer-section";
import ServicesGrid from "@/components/services-grid";
import ServiceDetails from "@/components/service-details";
import CommunitySection from "@/components/community-section";
import SocialProof from "@/components/social-proof";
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
        <BikeConfigurator />
        <ModernProducts />
        <ZubehoerSection />
        <ServicesGrid />
        <ServiceDetails />
        <CommunitySection />
        <SocialProof />
        <ImageGallery />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
