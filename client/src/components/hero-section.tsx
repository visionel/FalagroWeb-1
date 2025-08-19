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
    <section id="start" className="relative overflow-hidden bg-gradient-to-br from-falagro-blue via-falagro-blue-light to-blue-500 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="bike-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="2"/>
              <circle cx="50" cy="80" r="15" fill="none" stroke="currentColor" strokeWidth="2"/>
              <path d="M35 20 L65 20 L50 50 L35 20 M50 35 L50 65" stroke="currentColor" strokeWidth="2" fill="none"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bike-pattern)"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                Seit 2018
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                <Heart className="w-4 h-4 mr-1" />
                Liebe zum Rad
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                <Zap className="w-4 h-4 mr-1" />
                State of the Art
              </Badge>
            </div>

            <h1 className="text-4xl lg:text-6xl font-poppins font-bold leading-tight" data-testid="hero-title">
              Wir verstehen, was Sie{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                wirklich brauchen!
              </span>
            </h1>
            
            <div className="space-y-4">
              <p className="text-xl lg:text-2xl font-medium opacity-95" data-testid="hero-subtitle">
                Kompetenter Service mit <em>"state of the art"</em> Bikes
              </p>
              <p className="text-lg opacity-90 max-w-lg">
                Liebe zum Rad mit hochwertiger, auf Vertrauen basierender Beratung. 
                <strong> Zeit nehmen</strong> - das ist unser Motto.
              </p>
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

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                onClick={handleBookAppointment}
                size="lg"
                className="bg-white text-falagro-blue px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                data-testid="button-appointment"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Termin vereinbaren
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                onClick={handleCallNow}
                variant="outline"
                size="lg"
                className="border-2 border-white/70 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-falagro-blue transition-all duration-200 backdrop-blur-sm"
                data-testid="button-phone"
              >
                <Phone className="mr-2 h-5 w-5" />
                02562 1889817
              </Button>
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