import { Store, Bike, MapPin, Truck, Home, Package, UserCheck, Bot, RotateCcw, Battery, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServiceDetails() {
  const handleBookAppointment = () => {
    alert("Termine können Sie telefonisch unter 02562 1889817 oder per E-Mail an falagro@web.de vereinbaren.");
  };

  const services = [
    { icon: Store, label: "Showroom (neu & gebraucht)" },
    { icon: Bike, label: "Leihräder" },
    { icon: MapPin, label: "Geführte Touren" },
    { icon: Truck, label: "Hol-/Bringservice" },
    { icon: Home, label: "Vor-Ort Service" },
    { icon: Package, label: "Versender-Bike Reparatur" },
    { icon: UserCheck, label: "Ergonomieberatung" },
    { icon: Bot, label: "Schlauchautomat" },
    { icon: RotateCcw, label: "Inzahlungnahme" },
    { icon: Battery, label: "E-Bike Diagnosen" }
  ];

  return (
    <section id="service" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-falagro-gray mb-4" data-testid="service-details-title">
            Unser Service
          </h2>
          <p className="text-lg text-gray-600" data-testid="service-details-subtitle">
            Umfassende Betreuung rund ums Fahrrad
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern bike shop showroom" 
              className="rounded-xl shadow-lg"
              data-testid="service-image"
            />
          </div>
          <div>
            <h3 className="text-2xl font-poppins font-semibold text-falagro-gray mb-6" data-testid="service-showroom-title">
              Showroom & Mehr
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div key={index} className="flex items-center space-x-3" data-testid={`service-item-${index}`}>
                    <IconComponent className="text-falagro-blue h-5 w-5" />
                    <span className="text-sm">{service.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-falagro-blue text-white rounded-xl p-8 text-center">
          <h3 className="text-2xl font-poppins font-semibold mb-4" data-testid="cta-title">
            Bereit für Ihr neues Fahrrad?
          </h3>
          <p className="text-lg mb-6 opacity-90" data-testid="cta-description">
            Vereinbaren Sie noch heute einen Termin für eine persönliche Beratung.
          </p>
          <Button 
            onClick={handleBookAppointment}
            className="bg-white text-falagro-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            data-testid="cta-appointment-button"
          >
            <CalendarCheck className="mr-2 h-4 w-4" />
            Jetzt Termin sichern
          </Button>
        </div>
      </div>
    </section>
  );
}
