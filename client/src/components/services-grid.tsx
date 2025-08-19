import { Route, Mountain, Award, Settings, Baby, Cog, ArrowRight, Zap, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ServicesGrid() {
  const services = [
    {
      id: "konzepte",
      icon: Route,
      title: "Konzepte",
      description: "Bikes für Sport, Reisen und Alltag. Komplette Betreuung durch unsere Werkstatt mit Updates und Reparaturen.",
      highlights: ["Sportbikes", "Reiseräder", "Alltagsräder", "Werkstatt-Service"],
      color: "from-blue-500 to-blue-600"
    },
    {
      id: "vielfalt",
      icon: Mountain,
      title: "Vielfalt",
      description: "Mountain-, Cross-, City-, Fitness- und Rennräder. Mit leistungsstarken Bosch- und Panasonic-Antrieben.",
      highlights: ["Mountainbikes", "E-Bikes", "Citybikes", "Rennräder"],
      color: "from-green-500 to-emerald-600"
    },
    {
      id: "marken",
      icon: Award,
      title: "Premium Marken",
      description: "Bergamont und trenoli - unser technisches und stilvolles Sortiment für höchste Ansprüche.",
      highlights: ["Bergamont", "trenoli", "Premium Qualität", "Stilvolles Design"],
      color: "from-purple-500 to-purple-600"
    },
    {
      id: "kompetenz",
      icon: Settings,
      title: "Kompetenz",
      description: "Kettler, Hercules, Sensa. Komplettes Zubehör und Bekleidung - \"All Inklusive\" aus einer Hand.",
      highlights: ["Kettler", "Hercules", "Sensa", "All Inklusive"],
      color: "from-orange-500 to-red-500"
    },
    {
      id: "kinder",
      icon: Baby,
      title: "Kinder & Sicherheit",
      description: "Von Laufrädern bis Jugendrädern. Sichere Helme und Lichtsysteme - Verantwortung für kleine Verkehrsteilnehmer.",
      highlights: ["Laufräder", "Jugendräder", "Sichere Helme", "Lichtsysteme"],
      color: "from-pink-500 to-rose-500"
    },
    {
      id: "service-plus",
      icon: Cog,
      title: "Service Plus",
      description: "Ergonomieberatung, E-Bike Diagnosen, Hol- und Bringservice. Ihr Komfort ist unser Anspruch.",
      highlights: ["Ergonomie", "E-Bike Diagnose", "Hol-/Bringservice", "24/7 Notfall"],
      color: "from-cyan-500 to-blue-500"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="konzepte" className="py-20 bg-gradient-to-b from-falagro-gray-light to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Badge variant="secondary" className="bg-falagro-blue text-white px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              State of the Art Konzepte
            </Badge>
          </div>
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-falagro-gray mb-6" data-testid="services-title">
            Unsere Konzepte & Vielfalt
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="services-subtitle">
            Bikes für Sport, Reisen und Alltag - mit kompletter Betreuung durch unsere Meisterwerkstatt
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id} 
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden hover:-translate-y-2" 
                data-testid={`service-card-${service.id}`}
              >
                <CardContent className="p-0">
                  {/* Gradient Header */}
                  <div className={`bg-gradient-to-r ${service.color} p-6 text-white relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <IconComponent className="text-white w-6 h-6" />
                      </div>
                      <Star className="w-5 h-5 opacity-60" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-poppins font-semibold text-falagro-gray mb-3" data-testid={`service-title-${service.id}`}>
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed" data-testid={`service-description-${service.id}`}>
                      {service.description}
                    </p>
                    
                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.highlights.map((highlight, index) => (
                        <Badge key={index} variant="outline" className="text-xs bg-falagro-blue/5 border-falagro-blue/20 text-falagro-blue">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    <Button 
                      onClick={() => scrollToSection(service.id === 'service-plus' ? 'service' : service.id)}
                      variant="ghost" 
                      className="text-falagro-blue font-semibold hover:text-falagro-blue-light hover:bg-falagro-blue/5 transition-colors p-0 h-auto group-hover:translate-x-1 transition-transform"
                      data-testid={`service-button-${service.id}`}
                    >
                      Mehr erfahren <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Brands Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-poppins font-bold text-falagro-gray mb-6" id="marken">
              Unsere Premium Marken
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">B</span>
                </div>
                <div>
                  <h4 className="font-semibold text-falagro-gray">Bergamont</h4>
                  <p className="text-sm text-gray-600">Premium Mountain- und E-Bikes</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T</span>
                </div>
                <div>
                  <h4 className="font-semibold text-falagro-gray">trenoli</h4>
                  <p className="text-sm text-gray-600">Stilvolle Stadträder und E-Bikes</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">+</span>
                </div>
                <div>
                  <h4 className="font-semibold text-falagro-gray">Kettler, Hercules, Sensa</h4>
                  <p className="text-sm text-gray-600">Bewährte Qualität und Zuverlässigkeit</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative" id="vielfalt">
            <img 
              src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Vielfältige Fahrradauswahl bei Falagro" 
              className="rounded-2xl shadow-2xl w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h4 className="text-xl font-semibold mb-2">Vielfalt die begeistert</h4>
              <p className="text-sm opacity-90">Mountain-, Cross-, City-, Fitness- & Rennräder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}