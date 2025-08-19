import { Calendar, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const handleBookAppointment = () => {
    alert("Termine können Sie telefonisch unter 02562 1889817 oder per E-Mail an falagro@web.de vereinbaren.");
  };

  return (
    <section id="start" className="bg-gradient-to-r from-falagro-blue to-falagro-blue-light text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-poppins font-bold mb-6" data-testid="hero-title">
              Wir verstehen, was Sie wirklich brauchen!
            </h1>
            <p className="text-xl mb-8 opacity-90" data-testid="hero-subtitle">
              Kompetenter Service mit "state of the art" Bikes. Liebe zum Rad mit hochwertiger, auf Vertrauen basierender Beratung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleBookAppointment}
                className="bg-white text-falagro-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                data-testid="button-appointment"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Jetzt Termin sichern
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-falagro-blue transition-colors"
                data-testid="button-phone"
              >
                <Phone className="mr-2 h-4 w-4" />
                02562 1889817
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional bicycle shop with modern bikes" 
              className="rounded-xl shadow-2xl"
              data-testid="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
