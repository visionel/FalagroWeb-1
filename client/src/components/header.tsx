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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-gradient-to-r from-slate-900/95 via-blue-900/95 to-purple-900/95 backdrop-blur-xl shadow-2xl border-b border-blue-500/30" 
          : "bg-gradient-to-r from-black/60 via-blue-900/60 to-purple-900/60 backdrop-blur-lg"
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
            <div className={`relative w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 hover:rotate-3 ${
              isScrolled 
                ? "bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 animate-pulse" 
                : "bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500"
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl"></div>
              <div className="text-3xl font-bold drop-shadow-lg animate-bounce">
                🚲
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-ping"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-2xl font-poppins font-black transition-all duration-300 bg-gradient-to-r bg-clip-text text-transparent ${
                isScrolled 
                  ? "from-cyan-400 via-blue-400 to-purple-400 drop-shadow-md" 
                  : "from-yellow-300 via-white to-blue-200"
              }`}>
                FALAGRO BIKES
              </h1>
              <p className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                isScrolled ? "text-blue-300" : "text-yellow-200"
              }`}>
                🏆 GRONAU • PREMIUM BIKE EXPERIENCE
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" data-testid="desktop-nav">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`group relative flex items-center gap-2 px-4 py-3 rounded-2xl font-bold transition-all duration-500 hover:scale-110 hover:-translate-y-1 ${
                  isScrolled 
                    ? "text-white hover:bg-gradient-to-r hover:from-cyan-500/80 hover:to-purple-500/80 hover:shadow-lg hover:shadow-purple-500/50" 
                    : "text-white hover:bg-gradient-to-r hover:from-yellow-500/80 hover:to-red-500/80 hover:shadow-lg hover:shadow-red-500/50"
                }`}
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
                data-testid={`nav-item-${item.id}`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="text-xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 drop-shadow-lg">
                  {item.icon}
                </span>
                <span className="text-sm font-black uppercase tracking-wide whitespace-nowrap relative z-10">
                  {item.label}
                </span>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:w-full transition-all duration-300 rounded-full"></div>
              </button>
            ))}
          </nav>

          {/* Contact Info & Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className={`text-sm space-y-1 text-right ${
              isScrolled ? "text-cyan-300" : "text-yellow-200"
            }`}>
              <div className="flex items-center justify-end space-x-2 group">
                <Phone className="h-4 w-4 group-hover:animate-pulse" />
                <span className="font-bold">📞 02562 1889817</span>
              </div>
              <div className="flex items-center justify-end space-x-2 group">
                <MapPin className="h-4 w-4 group-hover:animate-bounce" />
                <span className="font-bold">📍 Gronau</span>
              </div>
            </div>
            <Button
              onClick={() => scrollToSection("kontakt")}
              className={`relative overflow-hidden group transition-all duration-500 hover:scale-110 hover:-translate-y-1 font-black uppercase tracking-wider shadow-2xl ${
                isScrolled 
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white border-0 hover:shadow-purple-500/50" 
                  : "bg-gradient-to-r from-yellow-400 to-red-500 hover:from-red-500 hover:to-pink-500 text-black border-0 hover:shadow-red-500/50"
              }`}
              data-testid="cta-button"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center gap-2">
                ⚡ BERATUNG JETZT
              </span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-3 rounded-2xl transition-all duration-300 hover:scale-110 ${
              isScrolled 
                ? "text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-purple-600 hover:to-pink-600 shadow-lg" 
                : "text-white bg-gradient-to-r from-yellow-500 to-red-500 hover:from-red-500 hover:to-pink-500 shadow-lg"
            }`}
            data-testid="mobile-menu-button"
          >
            {isMenuOpen ? <X className="h-6 w-6 animate-spin" /> : <Menu className="h-6 w-6 animate-pulse" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden transition-all duration-500 overflow-hidden ${
            isMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
          }`}
          data-testid="mobile-nav"
        >
          <nav className="pb-6 pt-4">
            <div className="bg-gradient-to-br from-slate-900/95 via-blue-900/95 to-purple-900/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-purple-500/30">
              <div className="space-y-3">
                {navItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="group block w-full text-left py-4 px-6 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/40 hover:to-purple-500/40 text-white font-bold rounded-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-cyan-500/30 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/30"
                    style={{
                      animationDelay: `${index * 0.1}s`
                    }}
                    data-testid={`mobile-nav-item-${item.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                        {item.icon}
                      </span>
                      <span className="uppercase tracking-wide text-sm">
                        {item.label}
                      </span>
                    </div>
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