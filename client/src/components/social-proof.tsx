import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote, ThumbsUp, Award, Users, MapPin } from "lucide-react";

export default function SocialProof() {
  const stats = [
    { number: "1000+", label: "Zufriedene Kunden", icon: Users },
    { number: "4.9", label: "Google Bewertung", icon: Star },
    { number: "30+", label: "Jahre Erfahrung", icon: Award },
    { number: "24/7", label: "Notfall-Service", icon: ThumbsUp }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Müller",
      location: "Gronau",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b547?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "Absolut fantastische Beratung! Michael hat sich wirklich Zeit genommen und das perfekte E-Bike für meine Bedürfnisse gefunden. Service ist top!",
      purchase: "Falagro E-Premium 2025",
      date: "2 Wochen her",
      verified: true
    },
    {
      id: 2,
      name: "Thomas Weber",
      location: "Enschede, NL",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "Kompetente Werkstatt! Mein Mountainbike läuft nach der Wartung wie neu. Faire Preise und schnelle Bearbeitung. Kann Falagro nur empfehlen!",
      purchase: "MTB Wartung Premium",
      date: "1 Monat her",
      verified: true
    },
    {
      id: 3,
      name: "Anna Schmidt",
      location: "Steinfurt",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "Das beste Fahrradgeschäft in der Region! Große Auswahl, faire Beratung ohne Verkaufsdruck. Mein City-Bike ist perfekt für den Alltag.",
      purchase: "City Comfort Elite",
      date: "3 Wochen her",
      verified: true
    },
    {
      id: 4,
      name: "Peter van Dijk",
      location: "Oldenzaal, NL",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "Grenzüberschreitender Service! Trotz Niederlande wurde ich wie ein Stammkunde behandelt. Schnelle Reparatur, faire Preise. Hartelijk bedankt!",
      purchase: "E-Bike Reparatur",
      date: "1 Woche her",
      verified: true
    },
    {
      id: 5,
      name: "Lisa Hofmann",
      location: "Gronau",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "Der Bike-Konfigurator auf der Website hat mir sehr geholfen! Vor Ort wurde dann alles perfekt angepasst. Mein Traumrad gefunden!",
      purchase: "Urban Explorer Pro",
      date: "4 Tage her",
      verified: true
    },
    {
      id: 6,
      name: "Jürgen Klein",
      location: "Ahaus",
      rating: 5,
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      text: "30 Jahre Treue zu Falagro! Von meinem ersten Fahrrad bis zum aktuellen E-Bike - immer beste Qualität und Service. Eine echte Institution!",
      purchase: "Stammkunde seit 1995",
      date: "letzte Woche",
      verified: true
    }
  ];

  const brands = [
    { name: "Bosch", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Bosch-logotype.svg" },
    { name: "Shimano", logo: "https://upload.wikimedia.org/wikipedia/commons/7/77/Shimano_logo.svg" },
    { name: "Trek", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Trek_Bicycle_Corporation_logo.svg" },
    { name: "Specialized", logo: "https://upload.wikimedia.org/wikipedia/commons/7/79/Specialized_Bicycle_Components_Logo.svg" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-gray-50" id="bewertungen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4 fill-green-600" />
            Verifizierte Kundenbewertungen
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Das sagen unsere{" "}
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Kunden
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Über 1000 zufriedene Kunden aus Gronau und dem Münsterland vertrauen auf unsere Expertise
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="group bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-12 h-12 ring-2 ring-blue-100">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback className="bg-blue-600 text-white">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      {testimonial.verified && (
                        <Badge className="bg-green-100 text-green-800 text-xs px-2 py-0.5">
                          ✓ Verifiziert
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-gray-500 text-sm">•</span>
                      <span className="text-gray-500 text-sm">{testimonial.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      <MapPin className="w-3 h-3" />
                      <span>{testimonial.location}</span>
                    </div>
                  </div>
                </div>

                <div className="relative mb-4">
                  <Quote className="w-8 h-8 text-blue-200 absolute -top-2 -left-2 z-0" />
                  <p className="text-gray-700 leading-relaxed relative z-10 pl-6">
                    {testimonial.text}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700 text-xs">
                    {testimonial.purchase}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partner Brands */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Unsere Premium-Partner</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 opacity-60 hover:opacity-80 transition-opacity duration-300">
            {brands.map((brand, index) => (
              <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300">
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="h-8 lg:h-10 w-auto filter brightness-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Google Reviews CTA */}
        <Card className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <Star className="w-16 h-16 text-yellow-400 mx-auto mb-6 fill-current" />
            <h3 className="text-3xl font-bold mb-4">Teile deine Erfahrung!</h3>
            <p className="text-blue-100 mb-6 text-lg max-w-2xl mx-auto">
              War dein Besuch bei Falagro so gut wie bei den anderen? 
              Lass es andere wissen und bewerte uns auf Google!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://g.page/r/CRQ7X4K9Z8zREBM/review" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 hover:bg-gray-100 font-semibold rounded-xl transition-colors duration-200"
              >
                <Star className="w-5 h-5 mr-2 fill-yellow-400 text-yellow-400" />
                Auf Google bewerten
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}