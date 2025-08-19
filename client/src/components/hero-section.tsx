import { Calendar, Phone, Star, ArrowRight, Zap, Heart, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
  const handleBookAppointment = () => {
    const element = document.getElementById("kontakt");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCallNow = () => {
    window.open("tel:025621889817", "_self");
  };

  return (
    <section id="start" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-falagro-blue to-slate-800 text-white">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-falagro-blue/90 via-blue-600/80 to-slate-900/90 z-10"></div>
        
        {/* Video Background Effect - Simulated with CSS */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')] bg-cover bg-center bg-fixed opacity-30"></div>
        
        {/* Modern Geometric Pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1"/>
              </linearGradient>
            </defs>
            <polygon points="0,0 400,0 200,300" fill="url(#grad1)" opacity="0.6">
              <animateTransform attributeName="transform" type="translate" values="0,0;50,0;0,0" dur="10s" repeatCount="indefinite"/>
            </polygon>
            <polygon points="800,0 1200,0 1000,400" fill="url(#grad1)" opacity="0.4">
              <animateTransform attributeName="transform" type="translate" values="0,0;-30,0;0,0" dur="15s" repeatCount="indefinite"/>
            </polygon>
            <circle cx="900" cy="600" r="200" fill="url(#grad1)" opacity="0.3">
              <animateTransform attributeName="transform" type="scale" values="1;1.2;1" dur="8s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-yellow-400/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-blue-400/20 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="space-y-10">
            {/* Modern Trust Indicators */}
            <div className="flex flex-wrap gap-4">
              <Badge variant="secondary" className="bg-white/15 backdrop-blur-md text-white border-white/30 hover:bg-white/25 transition-all duration-300 px-4 py-2">
                <Star className="w-4 h-4 mr-2 fill-yellow-400 text-yellow-400" />
                4.9★ Bewertung
              </Badge>
              <Badge variant="secondary" className="bg-white/15 backdrop-blur-md text-white border-white/30 hover:bg-white/25 transition-all duration-300 px-4 py-2">
                <Heart className="w-4 h-4 mr-2" />
                1000+ Kunden
              </Badge>
              <Badge variant="secondary" className="bg-white/15 backdrop-blur-md text-white border-white/30 hover:bg-white/25 transition-all duration-300 px-4 py-2">
                <Zap className="w-4 h-4 mr-2" />
                Premium Marken
              </Badge>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-poppins font-extrabold leading-tight tracking-tight" data-testid="hero-title">
                <span className="block text-white/90 text-3xl lg:text-4xl font-medium mb-3">Falagro Gronau</span>
                Dein perfektes{" "}
                <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                  Bike-Erlebnis
                </span>
              </h1>
              
              <p className="text-xl lg:text-3xl font-light text-white/95 max-w-2xl leading-relaxed" data-testid="hero-subtitle">
                Modernste E-Bikes, Premium-Service & individuelle Beratung für <strong>jeden Fahrstil</strong>
              </p>
            </div>

            {/* Live Statistics */}
            <div className="grid grid-cols-3 gap-6 py-6">
              <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="text-2xl lg:text-3xl font-bold text-yellow-400">30+</div>
                <div className="text-sm text-white/80">Jahre Expertise</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="text-2xl lg:text-3xl font-bold text-green-400">100+</div>
                <div className="text-sm text-white/80">Bike-Modelle</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="text-2xl lg:text-3xl font-bold text-blue-400">24/7</div>
                <div className="text-sm text-white/80">Service</div>
              </div>
            </div>

            {/* Quote from Michael Dücker */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
              <blockquote className="text-lg italic">
                "Bei uns bekommen Sie nicht nur ein Fahrrad - Sie bekommen eine vertrauensvolle Partnerschaft."
              </blockquote>
              <cite className="text-sm opacity-80 mt-2 block">
                — Michael Dücker, Zweiradmechanik-Meister & Betriebswirt HWO
              </cite>
            </div>

            {/* Modern Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Button 
                onClick={handleBookAppointment}
                size="lg"
                className="group relative bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white font-bold px-10 py-5 rounded-2xl hover:from-yellow-500 hover:to-pink-600 transition-all duration-300 shadow-2xl hover:shadow-orange-500/40 transform hover:scale-105 hover:-translate-y-1 overflow-hidden"
                data-testid="cta-appointment"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center">
                  <Calendar className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="text-lg">Termin buchen</span>
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </Button>
              
              <Button 
                onClick={handleCallNow}
                variant="outline"
                size="lg"
                className="group border-2 border-white/40 bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-bold hover:bg-white hover:text-falagro-blue transition-all duration-300 hover:scale-105 hover:-translate-y-1 shadow-xl"
                data-testid="cta-call"
              >
                <Phone className="mr-3 h-6 w-6 group-hover:animate-pulse" />
                <span className="text-lg">Sofort anrufen</span>
              </Button>
            </div>

            {/* Quick Features */}
            <div className="flex flex-wrap gap-4 pt-6 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Kostenlose Beratung</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span>Probefahrt möglich</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                <span>30 Jahre Erfahrung</span>
              </div>
            </div>

            <p className="text-sm opacity-75">
              📍 Gildehauser Str. 74, 48599 Gronau • ☕ Wir laden Sie auf einen Kaffee ein
            </p>
          </div>

          <div className="relative">
            {/* Main Hero Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1544191696-15693072c5b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Moderne Fahrräder im Falagro Showroom" 
                className="w-full h-96 lg:h-[500px] object-cover"
                data-testid="hero-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              
              {/* Floating Elements */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <Bike className="h-6 w-6 text-falagro-blue" />
              </div>
            </div>

            {/* Background accent */}
            <div className="absolute -inset-4 bg-gradient-to-r from-white/20 to-white/10 rounded-3xl -z-10 blur-xl"></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16">
          <div className="animate-bounce">
            <ArrowRight className="h-6 w-6 rotate-90 opacity-60" />
          </div>
        </div>
      </div>
    </section>
  );
}