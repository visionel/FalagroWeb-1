import { Route, Mountain, Award, Settings, Baby, Cog, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ServicesGrid() {
  const services = [
    {
      id: "konzepte",
      icon: Route,
      title: "Konzepte",
      description: "Bikes für Sport, Reisen und Alltag. Komplette Betreuung durch unsere Werkstatt mit Updates und Reparaturen."
    },
    {
      id: "vielfalt",
      icon: Mountain,
      title: "Vielfalt",
      description: "Mountain-, Cross-, City-, Fitness- und Rennräder. Mit leistungsstarken Bosch- und Panasonic-Antrieben."
    },
    {
      id: "marken",
      icon: Award,
      title: "Marken",
      description: "Bergamont und trenoli - unser technisches und stilvolles Sortiment für höchste Ansprüche."
    },
    {
      id: "kompetenz",
      icon: Settings,
      title: "Kompetenz",
      description: "Kettler, Hercules, Sensa. Komplettes Zubehör und Bekleidung - \"All Inklusive\" aus einer Hand."
    },
    {
      id: "kinder",
      icon: Baby,
      title: "Kinder",
      description: "Von Laufrädern bis Jugendrädern. Sichere Helme und Lichtsysteme - Verantwortung für kleine Verkehrsteilnehmer."
    },
    {
      id: "service-plus",
      icon: Cog,
      title: "Service Plus",
      description: "Ergonomieberatung, E-Bike Diagnosen, Hol- und Bringservice. Ihr Komfort ist unser Anspruch."
    }
  ];

  return (
    <section id="konzepte" className="py-20 bg-falagro-gray-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-falagro-gray mb-4" data-testid="services-title">
            Unsere Konzepte
          </h2>
          <p className="text-lg text-gray-600" data-testid="services-subtitle">
            Bikes für Sport, Reisen und Alltag - mit kompletter Betreuung
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow" data-testid={`service-card-${service.id}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-falagro-blue rounded-lg flex items-center justify-center mb-6">
                    <IconComponent className="text-white text-2xl w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-falagro-gray mb-4" data-testid={`service-title-${service.id}`}>
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6" data-testid={`service-description-${service.id}`}>
                    {service.description}
                  </p>
                  <Button 
                    variant="ghost" 
                    className="text-falagro-blue font-semibold hover:text-falagro-blue-light transition-colors p-0 h-auto"
                    data-testid={`service-button-${service.id}`}
                  >
                    Mehr erfahren <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
