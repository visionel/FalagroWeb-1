import { Bike, MapPin, Phone, Mail, Clock, Heart, ExternalLink } from "lucide-react";
import { SiFacebook, SiInstagram, SiGoogle } from "react-icons/si";
import { Button } from "@/components/ui/button";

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

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { id: "start", label: "Start" },
    { id: "uber-uns", label: "Über uns" },
    { id: "konzepte", label: "Konzepte" },
    { id: "vielfalt", label: "Vielfalt" },
    { id: "marken", label: "Marken" },
    { id: "service", label: "Service" },
    { id: "kontakt", label: "Kontakt" }
  ];

  const services = [
    "🚲 Fahrräder (auch gebraucht)",
    "💼 Zubehör & Ausrüstung", 
    "⚙️ Fahrradteile & Komponenten",
    "🪛 Reparatur & Wartung",
    "💬 Fachberatung vor Ort",
    "🔧 E-Bike Spezial-Service"
  ];

  return (
    <footer className="bg-gradient-to-b from-falagro-gray to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6" data-testid="footer-logo">
              <div className="w-14 h-14 bg-gradient-to-br from-falagro-blue via-blue-600 to-falagro-blue-light rounded-2xl flex items-center justify-center shadow-xl">
                <div className="text-2xl">🚲</div>
              </div>
              <div>
                <h3 className="text-2xl font-poppins font-bold">Falagro Bikes</h3>
                <p className="text-sm text-blue-300 font-medium">Gronau • Alles für optimales Fahrradvergnügen!</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6" data-testid="footer-description">
              Ihr vertrauensvoller Partner für hochwertige Fahrräder und professionellen Service in Gronau seit 2018. 
              <span className="flex items-center mt-2 text-falagro-blue-light">
                <Heart className="h-4 w-4 mr-1" />
                Liebe zum Rad
              </span>
            </p>
            
            {/* Contact Quick Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center text-gray-400">
                <Phone className="h-4 w-4 mr-2 text-falagro-blue" />
                <a href="tel:025621889817" className="hover:text-white transition-colors">
                  02562 1889817
                </a>
              </div>
              <div className="flex items-center text-gray-400">
                <Mail className="h-4 w-4 mr-2 text-falagro-blue" />
                <a href="mailto:falagro@web.de" className="hover:text-white transition-colors">
                  falagro@web.de
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-6 text-white" data-testid="footer-navigation-title">
              Navigation
            </h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <button 
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-gray-400 hover:text-falagro-blue-light transition-colors text-left text-sm"
                  data-testid={`footer-link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-6 text-white">
              Unsere Services
            </h4>
            <div className="space-y-3">
              {services.map((service, index) => (
                <div key={index} className="text-gray-400 text-sm">
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-6 text-white" data-testid="footer-contact-title">
              Kontakt & Zeiten
            </h4>
            <div className="space-y-4 text-gray-400 text-sm">
              <div data-testid="footer-address">
                <div className="flex items-start space-x-2 mb-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-falagro-blue flex-shrink-0" />
                  <div>
                    Gildehauser Str. 74<br />
                    48599 Gronau (Westfalen)
                  </div>
                </div>
              </div>
              
              <div data-testid="footer-hours">
                <div className="flex items-center space-x-2 mb-4">
                  <Clock className="h-5 w-5 text-falagro-blue" />
                  <span className="font-semibold text-white text-lg">Öffnungszeiten</span>
                </div>
                <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-4 border border-blue-500/20">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Montag - Freitag</span>
                      <span className="text-white font-semibold">9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Samstag</span>
                      <span className="text-white font-semibold">9:00 - 16:00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Sonntag</span>
                      <span className="text-red-300 font-semibold">Geschlossen</span>
                    </div>
                    <div className="pt-2 border-t border-blue-500/20">
                      <span className="text-xs text-blue-300">📞 Notfall-Service: 24/7 verfügbar</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media & Tagging */}
            <div className="mt-6">
              <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-4 border border-purple-500/20 mb-4">
                <h5 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                  📸 Taggen Sie uns
                </h5>
                <p className="text-xs text-purple-200 mb-3">
                  Teilen Sie Ihre Fahrrad-Erlebnisse mit @FalagroGronau
                </p>
                <div className="flex space-x-2">
                  <a 
                    href="#" 
                    className="px-3 py-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg text-xs text-white hover:scale-105 transition-transform"
                    data-testid="social-facebook"
                  >
                    📘 Facebook
                  </a>
                  <a 
                    href="#" 
                    className="px-3 py-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg text-xs text-white hover:scale-105 transition-transform"
                    data-testid="social-instagram"
                  >
                    📷 Instagram
                  </a>
                  <a 
                    href="https://g.page/r/CRQ7X4K9Z8zREBM/review" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg text-xs text-white hover:scale-105 transition-transform"
                    data-testid="social-google"
                  >
                    ⭐ Google
                  </a>
                </div>
              </div>
              
              <h5 className="text-sm font-medium text-white mb-3">Folgen & Bewerten</h5>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-500/50"
                  data-testid="social-facebook-icon"
                >
                  <SiFacebook className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gradient-to-br from-pink-600 to-purple-600 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-pink-500/50"
                  data-testid="social-instagram-icon"
                >
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://g.page/r/CRQ7X4K9Z8zREBM/review" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-green-500/50"
                  data-testid="social-google-icon"
                >
                  <SiGoogle className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm" data-testid="footer-copyright">
                &copy; {currentYear} Falagro - Fahrradladen Gronau GmbH. Alle Rechte vorbehalten.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Inhaber: Michael Dücker (Zweiradmechanik-Meister & Betriebswirt HWO)
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="flex space-x-4 text-xs">
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-legal-impressum">
                  Impressum
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-legal-privacy">
                  Datenschutz
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  AGB
                </a>
              </div>
              <Button
                onClick={() => scrollToSection("start")}
                size="sm"
                variant="outline"
                className="border-falagro-blue text-falagro-blue hover:bg-falagro-blue hover:text-white transition-all duration-200"
              >
                Nach oben
              </Button>
            </div>
          </div>
        </div>

        {/* Special Message */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-falagro-blue/10 backdrop-blur-sm border border-falagro-blue/20 rounded-full px-6 py-2">
            <Heart className="h-4 w-4 text-falagro-blue" />
            <span className="text-sm text-falagro-blue-light">
              "Zeit nehmen" - das ist unser Motto seit 2018
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}