import { Store, Bike, MapPin, Truck, Home, Package, UserCheck, Bot, RotateCcw, Battery, CalendarCheck, Clock, Shield, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ServiceDetails() {
  const handleBookAppointment = () => {
    const element = document.getElementById("kontakt");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    { icon: Store, label: "Showroom (neu & gebraucht)", description: "Große Auswahl an neuen und geprüften Gebrauchtfahrrädern" },
    { icon: Bike, label: "Leihräder", description: "Hochwertige Leihräder für Ihre spontanen Fahrradtouren" },
    { icon: MapPin, label: "Geführte Touren", description: "Entdecken Sie Gronau und Umgebung mit unseren Guides" },
    { icon: Truck, label: "Hol-/Bringservice", description: "Bequem von zuhause - wir holen und bringen Ihr Rad" },
    { icon: Home, label: "Vor-Ort Service", description: "Reparaturen und Wartung direkt bei Ihnen zuhause" },
    { icon: Package, label: "Versender-Bike Reparatur", description: "Professionelle Montage von Online-Käufen" },
    { icon: UserCheck, label: "Ergonomieberatung", description: "Optimale Sitzposition für maximalen Komfort" },
    { icon: Bot, label: "Bikeomat & Schlauchautomat", description: "24/7 Notfall-Service für Pannen" },
    { icon: RotateCcw, label: "Inzahlungnahme", description: "Faire Bewertung Ihres alten Fahrrads" },
    { icon: Battery, label: "E-Bike Diagnosen", description: "Professionelle Analyse und Wartung Ihres E-Bikes" }
  ];

  const specialServices = [
    {
      title: "Kinder & Sicherheit",
      description: "Verantwortung für kleine Verkehrsteilnehmer",
      features: ["Laufräder ab 12 Monaten", "Jugendräder bis 26 Zoll", "Sichere Helme & Schutzausrüstung", "Hochwertige Lichtsysteme"],
      icon: Shield,
      id: "kinder"
    },
    {
      title: "Kompetenz & Zubehör",
      description: "All Inklusive aus einer Hand",
      features: ["Kettler Premium-Räder", "Hercules Traditionsmarke", "Sensa Sportbikes", "Komplettes Zubehör & Bekleidung"],
      icon: Wrench,
      id: "kompetenz"
    }
  ];

  return (
    <section id="service" className="py-20 bg-gradient-to-b from-white to-falagro-gray-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-falagro-blue text-white px-4 py-2 mb-4">
            <Clock className="w-4 h-4 mr-2" />
            24/7 Service verfügbar
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-falagro-gray mb-6" data-testid="service-details-title">
            Unser umfassender Service
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="service-details-subtitle">
            Von der Beratung bis zur Reparatur - wir sind Ihr verlässlicher Partner rund ums Fahrrad
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Moderne Fahrradwerkstatt bei Falagro" 
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              data-testid="service-image"
            />
          </div>
          <div>
            <h3 className="text-3xl font-poppins font-bold text-falagro-gray mb-6" data-testid="service-showroom-title">
              Showroom & Service-Center
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Unser modernes Service-Center bietet Ihnen alles unter einem Dach. 
              Von der ersten Beratung bis zur langfristigen Betreuung Ihres Fahrrads.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow" data-testid={`service-item-${index}`}>
                    <div className="w-8 h-8 bg-falagro-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="text-falagro-blue h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-falagro-gray">{service.label}</div>
                      <div className="text-xs text-gray-600">{service.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Special Services */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {specialServices.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-0" id={service.id}>
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-falagro-blue rounded-xl flex items-center justify-center mr-4">
                      <IconComponent className="text-white h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-poppins font-semibold text-falagro-gray">{service.title}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-falagro-blue rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="relative overflow-hidden bg-gradient-to-r from-falagro-blue via-falagro-blue-light to-blue-500 text-white rounded-2xl p-8 lg:p-12">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="service-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="20" cy="10" r="3" fill="currentColor"/>
                  <circle cx="20" cy="30" r="3" fill="currentColor"/>
                  <path d="M15 10 L25 10 L20 20 L15 10" stroke="currentColor" strokeWidth="1" fill="none"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#service-pattern)"/>
            </svg>
          </div>
          
          <div className="relative z-10 text-center">
            <h3 className="text-3xl lg:text-4xl font-poppins font-bold mb-4" data-testid="cta-title">
              Bereit für Ihr perfektes Fahrrad?
            </h3>
            <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto" data-testid="cta-description">
              Vereinbaren Sie noch heute einen Termin für eine persönliche Beratung. 
              Wir nehmen uns die Zeit, die Sie verdienen.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                onClick={handleBookAppointment}
                size="lg"
                className="bg-white text-falagro-blue px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 shadow-xl hover:shadow-2xl"
                data-testid="cta-appointment-button"
              >
                <CalendarCheck className="mr-2 h-5 w-5" />
                Jetzt Termin sichern
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white/70 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-falagro-blue transition-all duration-200"
                onClick={() => window.open("tel:025621889817", "_self")}
              >
                Sofort anrufen: 02562 1889817
              </Button>
            </div>
            <p className="text-sm opacity-75 mt-6">
              ☕ Wir laden Sie herzlich auf einen Kaffee ein!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}