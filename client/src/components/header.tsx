import { useState, useEffect } from "react";
import { Bike, Menu, X, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: "start", label: "Start", icon: "🏠" },
    { id: "uber-uns", label: "Über uns", icon: "ℹ️" },
    { id: "konfigurator", label: "Bike-Finder", icon: "🎯" },
    { id: "produkte", label: "Fahrräder", icon: "🚲" },
    { id: "zubehoer", label: "Zubehör", icon: "💼" },
    { id: "service", label: "Service & Reparatur", icon: "⚙️" },
    { id: "community", label: "Community", icon: "👥" },
    { id: "kontakt", label: "Kontakt", icon: "📞" }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200" 
          : "bg-transparent"
      }`}
      data-testid="header"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("start")}
            className="flex items-center space-x-3 group"
            data-testid="header-logo"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-105 ${
              isScrolled 
                ? "bg-gradient-to-br from-falagro-blue via-blue-600 to-falagro-blue-light" 
                : "bg-gradient-to-br from-white to-gray-100"
            }`}>
              <div className="text-2xl font-bold">
                {isScrolled ? "🚲" : "🚲"}
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-xl font-poppins font-extrabold transition-colors ${
                isScrolled ? "text-falagro-gray" : "text-white"
              }`}>
                Falagro Bikes
              </h1>
              <p className={`text-sm font-medium transition-colors ${
                isScrolled ? "text-blue-600" : "text-blue-200"
              }`}>
                Gronau • Alles für optimales Fahrradvergnügen!
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2" data-testid="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`group flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${
                  isScrolled 
                    ? "text-gray-700 hover:bg-blue-50 hover:text-falagro-blue" 
                    : "text-white hover:bg-white/10 hover:text-falagro-blue-light"
                }`}
                data-testid={`nav-item-${item.id}`}
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                  {item.icon}
                </span>
                <span className="text-sm font-semibold whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          {/* Contact Info & Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className={`text-sm space-y-1 text-right ${
              isScrolled ? "text-gray-600" : "text-white/90"
            }`}>
              <div className="flex items-center justify-end space-x-1">
                <Phone className="h-3 w-3" />
                <span>02562 1889817</span>
              </div>
              <div className="flex items-center justify-end space-x-1">
                <MapPin className="h-3 w-3" />
                <span>Gildehauser Str. 74</span>
              </div>
            </div>
            <Button
              onClick={() => scrollToSection("kontakt")}
              className={`transition-all duration-200 ${
                isScrolled 
                  ? "bg-falagro-blue text-white hover:bg-falagro-blue-light" 
                  : "bg-white text-falagro-blue hover:bg-gray-100"
              }`}
              data-testid="cta-button"
            >
              Termin vereinbaren
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled 
                ? "text-gray-700 hover:bg-gray-100" 
                : "text-white hover:bg-white/10"
            }`}
            data-testid="mobile-menu-button"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
          data-testid="mobile-nav"
        >
          <nav className="pb-6 pt-2">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-gray-200">
              <div className="space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left py-3 px-4 text-gray-700 font-medium hover:bg-falagro-blue/5 hover:text-falagro-blue rounded-lg transition-colors"
                    data-testid={`mobile-nav-item-${item.id}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-3">
                  <a 
                    href="tel:025621889817"
                    className="flex items-center space-x-3 text-gray-600 hover:text-falagro-blue transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>02562 1889817</span>
                  </a>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>Gildehauser Str. 74, Gronau</span>
                  </div>
                </div>
                <Button
                  onClick={() => scrollToSection("kontakt")}
                  className="w-full mt-4 bg-falagro-blue text-white hover:bg-falagro-blue-light"
                >
                  Jetzt Termin vereinbaren
                </Button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}