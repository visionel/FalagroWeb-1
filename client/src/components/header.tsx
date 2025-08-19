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
      <div className="container mx-auto px-2 sm:px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-1 sm:gap-4">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("start")}
            className="flex items-center space-x-1 sm:space-x-3 group min-w-0 flex-shrink-0"
            data-testid="header-logo"
          >
            <div className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-xl transition-all duration-500 hover:scale-110 hover:rotate-3 ${
              isScrolled 
                ? "bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 animate-pulse" 
                : "bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500"
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl sm:rounded-3xl"></div>
              <div className="text-xl sm:text-3xl font-bold drop-shadow-lg animate-bounce">
                🚲
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-ping"></div>
            </div>
            <div className="hidden xs:block sm:block min-w-0 max-w-[120px] sm:max-w-[200px]">
              <h1 className={`text-sm sm:text-lg font-poppins font-black transition-all duration-300 bg-gradient-to-r bg-clip-text text-transparent truncate ${
                isScrolled 
                  ? "from-cyan-400 via-blue-400 to-purple-400" 
                  : "from-yellow-300 via-white to-blue-200"
              }`}>
                FALAGRO BIKES
              </h1>
              <p className={`text-xs font-semibold transition-colors truncate ${
                isScrolled ? "text-blue-300" : "text-yellow-200"
              }`}>
                <span className="hidden sm:inline">Gronau • Premium Bikes</span>
                <span className="sm:hidden">Gronau</span>
              </p>
            </div>
          </button>

          {/* Desktop & Tablet Navigation */}
          <nav className="hidden md:flex items-center flex-1 justify-center max-w-[700px]" data-testid="desktop-nav">
            <div className="relative nav-container w-full">
              <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide nav-scroll pb-2 px-4" 
                   style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
                {navItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`group relative flex flex-col items-center gap-1 px-3 lg:px-4 py-2 rounded-xl font-bold transition-all duration-300 hover:scale-105 min-w-fit flex-shrink-0 ${
                      isScrolled 
                        ? "text-white hover:bg-gradient-to-r hover:from-cyan-500/80 hover:to-purple-500/80 hover:shadow-lg" 
                        : "text-white hover:bg-gradient-to-r hover:from-yellow-500/80 hover:to-red-500/80 hover:shadow-lg"
                    }`}
                    data-testid={`nav-item-${item.id}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="text-lg lg:text-xl group-hover:scale-125 transition-all duration-300 flex-shrink-0 drop-shadow-lg">
                      {item.icon}
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider whitespace-nowrap relative z-10 group-hover:text-yellow-200 transition-colors">
                      {item.label}
                    </span>
                    <div className="absolute -bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:w-full transition-all duration-300 rounded-full shadow-lg"></div>
                  </button>
                ))}
              </div>
              
              {/* Scroll Indicators */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/30 to-transparent pointer-events-none rounded-l-xl"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/30 to-transparent pointer-events-none rounded-r-xl"></div>
            </div>
          </nav>

          {/* Contact Info & Actions */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-3 flex-shrink-0">
            <div className={`text-xs space-y-1 text-right max-w-[100px] xl:max-w-[120px] ${
              isScrolled ? "text-cyan-300" : "text-yellow-200"
            }`}>
              <div className="flex items-center justify-end space-x-1 group">
                <Phone className="h-3 w-3 group-hover:animate-pulse flex-shrink-0" />
                <span className="font-semibold truncate text-xs">02562 1889817</span>
              </div>
              <div className="flex items-center justify-end space-x-1 group">
                <MapPin className="h-3 w-3 group-hover:animate-bounce flex-shrink-0" />
                <span className="font-semibold truncate text-xs">Gronau</span>
              </div>
            </div>
            <Button
              onClick={() => scrollToSection("kontakt")}
              className={`relative overflow-hidden group transition-all duration-300 hover:scale-105 font-bold text-xs px-3 py-2 shadow-lg min-w-fit ${
                isScrolled 
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white border-0" 
                  : "bg-gradient-to-r from-yellow-400 to-red-500 hover:from-red-500 hover:to-pink-500 text-black border-0"
              }`}
              data-testid="cta-button"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center gap-1 whitespace-nowrap">
                ⚡ BERATUNG
              </span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 sm:p-3 rounded-xl sm:rounded-2xl transition-all duration-300 hover:scale-110 flex-shrink-0 ${
              isScrolled 
                ? "text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-purple-600 hover:to-pink-600 shadow-lg" 
                : "text-white bg-gradient-to-r from-yellow-500 to-red-500 hover:from-red-500 hover:to-pink-500 shadow-lg"
            }`}
            data-testid="mobile-menu-button"
          >
            {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6 animate-pulse" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            isMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
          }`}
          data-testid="mobile-nav"
        >
          <nav className="pb-4 sm:pb-6 pt-2 sm:pt-4">
            <div className="bg-gradient-to-br from-slate-900/95 via-blue-900/95 to-purple-900/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl border border-purple-500/30 mx-2 sm:mx-0">
              <div className="space-y-2 sm:space-y-3">
                {navItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="group block w-full text-left py-3 sm:py-4 px-4 sm:px-6 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/40 hover:to-purple-500/40 text-white font-bold rounded-xl sm:rounded-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-cyan-500/30 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/30"
                    style={{
                      animationDelay: `${index * 0.1}s`
                    }}
                    data-testid={`mobile-nav-item-${item.id}`}
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="text-xl sm:text-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 flex-shrink-0">
                        {item.icon}
                      </span>
                      <span className="uppercase tracking-wide text-xs sm:text-sm font-black">
                        {item.label}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-purple-500/30">
                <div className="space-y-2 sm:space-y-3">
                  <a 
                    href="tel:025621889817"
                    className="flex items-center space-x-2 sm:space-x-3 text-cyan-300 hover:text-white transition-colors group"
                  >
                    <Phone className="h-4 w-4 group-hover:animate-pulse" />
                    <span className="text-sm sm:text-base font-semibold">📞 02562 1889817</span>
                  </a>
                  <div className="flex items-center space-x-2 sm:space-x-3 text-purple-300">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm sm:text-base font-semibold">📍 Gildehauser Str. 74, Gronau</span>
                  </div>
                </div>
                <Button
                  onClick={() => scrollToSection("kontakt")}
                  className="w-full mt-3 sm:mt-4 bg-gradient-to-r from-yellow-400 to-red-500 hover:from-red-500 hover:to-pink-500 text-black font-bold py-3 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  ⚡ JETZT BERATUNG VEREINBAREN
                </Button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}