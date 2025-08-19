import { useState, useEffect } from "react";
import { Menu, X, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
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
      
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { id: "start", label: "Start" },
    { id: "uber-uns", label: "Über uns" },
    { id: "konzepte", label: "Konzepte" },
    { id: "vielfalt", label: "Vielfalt" },
    { id: "marken", label: "Marken" },
    { id: "kompetenz", label: "Kompetenz" },
    { id: "kinder", label: "Kinder" },
    { id: "service", label: "Service" },
    { id: "kontakt", label: "Kontakt" }
  ];

  return (
    <header className={`bg-white shadow-lg sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "shadow-xl" : ""}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3" data-testid="logo">
            <div className="w-12 h-12 bg-falagro-blue rounded-lg flex items-center justify-center">
              <Bike className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-xl font-poppins font-bold text-falagro-gray">Falagro</h1>
              <p className="text-sm text-gray-600">Fahrradladen Gronau</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-falagro-gray hover:text-falagro-blue transition-colors font-medium"
                data-testid={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-falagro-gray hover:text-falagro-blue"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-button"
          >
            {isMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4" data-testid="mobile-menu">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-falagro-gray hover:text-falagro-blue transition-colors font-medium py-2 text-left"
                  data-testid={`mobile-nav-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
