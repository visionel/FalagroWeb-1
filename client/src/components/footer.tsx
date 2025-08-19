import { Bike, MapPin, Phone, Mail } from "lucide-react";
import { SiFacebook, SiInstagram, SiGoogle } from "react-icons/si";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const targetPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-falagro-gray text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6" data-testid="footer-logo">
              <div className="w-12 h-12 bg-falagro-blue rounded-lg flex items-center justify-center">
                <Bike className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-poppins font-bold">Falagro</h3>
                <p className="text-sm text-gray-400">Fahrradladen Gronau</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm" data-testid="footer-description">
              Ihr vertrauensvoller Partner für hochwertige Fahrräder und professionellen Service in Gronau seit 2018.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-6" data-testid="footer-navigation-title">
              Navigation
            </h4>
            <div className="space-y-3">
              <button 
                onClick={() => scrollToSection("start")}
                className="block text-gray-400 hover:text-white transition-colors text-left"
                data-testid="footer-link-start"
              >
                Start
              </button>
              <button 
                onClick={() => scrollToSection("uber-uns")}
                className="block text-gray-400 hover:text-white transition-colors text-left"
                data-testid="footer-link-about"
              >
                Über uns
              </button>
              <button 
                onClick={() => scrollToSection("konzepte")}
                className="block text-gray-400 hover:text-white transition-colors text-left"
                data-testid="footer-link-concepts"
              >
                Konzepte
              </button>
              <button 
                onClick={() => scrollToSection("service")}
                className="block text-gray-400 hover:text-white transition-colors text-left"
                data-testid="footer-link-service"
              >
                Service
              </button>
              <button 
                onClick={() => scrollToSection("kontakt")}
                className="block text-gray-400 hover:text-white transition-colors text-left"
                data-testid="footer-link-contact"
              >
                Kontakt
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-6" data-testid="footer-contact-title">
              Kontakt
            </h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <div data-testid="footer-address">
                <MapPin className="inline mr-2 h-4 w-4" />
                Gildehauser Str. 74<br />
                48599 Gronau
              </div>
              <div data-testid="footer-phone">
                <Phone className="inline mr-2 h-4 w-4" />
                <a href="tel:025621889817" className="hover:text-white transition-colors">
                  02562 1889817
                </a>
              </div>
              <div data-testid="footer-email">
                <Mail className="inline mr-2 h-4 w-4" />
                <a href="mailto:falagro@web.de" className="hover:text-white transition-colors">
                  falagro@web.de
                </a>
              </div>
            </div>
          </div>

          {/* Social & Legal */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-6" data-testid="footer-social-title">
              Folgen Sie uns
            </h4>
            <div className="flex space-x-4 mb-6">
              <a 
                href="#" 
                className="w-10 h-10 bg-falagro-blue rounded-lg flex items-center justify-center hover:bg-falagro-blue-light transition-colors"
                data-testid="social-facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-falagro-blue rounded-lg flex items-center justify-center hover:bg-falagro-blue-light transition-colors"
                data-testid="social-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-falagro-blue rounded-lg flex items-center justify-center hover:bg-falagro-blue-light transition-colors"
                data-testid="social-google"
              >
                <SiGoogle className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-2 text-gray-400 text-sm">
              <a href="#" className="block hover:text-white transition-colors" data-testid="footer-legal-impressum">
                Impressum
              </a>
              <a href="#" className="block hover:text-white transition-colors" data-testid="footer-legal-privacy">
                Datenschutz
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p data-testid="footer-copyright">
            &copy; 2023 by Falagro - Fahrradladen Gronau GmbH. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
