import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingBag, Shield, Zap, Settings, 
  Wrench, Flashlight, Lock, MapPin, 
  Star, ArrowRight, Package, CheckCircle
} from "lucide-react";

export default function ZubehoerSection() {
  const categories = [
    {
      title: "💼 Zubehör & Ausrüstung",
      icon: ShoppingBag,
      description: "Alles für Komfort und Sicherheit",
      items: [
        { name: "Premium Helme", price: "ab €45", image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", popular: true },
        { name: "Sicherheitsbeleuchtung", price: "ab €25", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", new: true },
        { name: "Hochwertige Schlösser", price: "ab €35", image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", bestseller: true },
        { name: "Fahrradtaschen", price: "ab €29", image: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", popular: false }
      ]
    },
    {
      title: "⚙️ Fahrradteile & Komponenten",
      icon: Settings,
      description: "Hochwertige Ersatzteile und Upgrades",
      items: [
        { name: "Schaltungskomponenten", price: "ab €15", image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", professional: true },
        { name: "Bremssysteme", price: "ab €45", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", safety: true },
        { name: "Reifen & Schläuche", price: "ab €12", image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", essential: true },
        { name: "Ketten & Kassetten", price: "ab €18", image: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300", durability: true }
      ]
    },
    {
      title: "🪛 Reparatur & Wartung",
      icon: Wrench,
      description: "Professioneller Service für alle Marken",
      services: [
        { name: "Express-Reparatur", time: "1-2 Stunden", price: "ab €25", urgent: true },
        { name: "Komplette Inspektion", time: "3-4 Stunden", price: "ab €55", thorough: true },
        { name: "E-Bike Diagnose", time: "2-3 Stunden", price: "ab €45", specialized: true },
        { name: "Fahrradwäsche & Pflege", time: "1 Stunde", price: "ab €15", care: true }
      ]
    }
  ];

  const specialOffers = [
    {
      title: "Wartungspaket Premium",
      description: "Komplette Inspektion + Reinigung + kleine Reparaturen",
      originalPrice: 89,
      salePrice: 65,
      savings: 24,
      icon: Shield,
      features: ["Vollständige Inspektion", "Professionelle Reinigung", "Kleinreparaturen inklusive", "6 Monate Garantie"]
    },
    {
      title: "Sicherheits-Set Komplett",
      description: "Helm + Beleuchtung + Schloss für optimale Sicherheit",
      originalPrice: 125,
      salePrice: 95,
      savings: 30,
      icon: Lock,
      features: ["Premium Helm", "LED-Beleuchtung", "Sicherheitsschloss", "Reflektoren-Set"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50" id="zubehoer">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Package className="w-4 h-4" />
            Zubehör & Service
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Alles für das{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              optimale Fahrradvergnügen
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Von Zubehör über Fahrradteile bis hin zu professioneller Reparatur - 
            wir haben alles für dein perfektes Fahrerlebnis
          </p>
        </div>

        {/* Special Offers */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {specialOffers.map((offer, index) => (
            <Card key={index} className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
              <div className="absolute top-4 right-4">
                <Badge className="bg-yellow-400 text-black font-bold">
                  €{offer.savings} sparen!
                </Badge>
              </div>
              
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <offer.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-white">{offer.title}</CardTitle>
                    <p className="text-blue-100 text-sm">{offer.description}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-bold text-yellow-300">€{offer.salePrice}</span>
                  <span className="text-lg line-through text-white/60">€{offer.originalPrice}</span>
                </div>
                
                <div className="space-y-3 mb-6">
                  {offer.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-300" />
                      <span className="text-white/90 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                  Jetzt sichern
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Categories */}
        <div className="space-y-16">
          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">{category.title}</h3>
                  <p className="text-gray-600 text-lg">{category.description}</p>
                </div>
              </div>

              {/* Products Grid */}
              {category.items && (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <Card key={itemIndex} className="group overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0 hover:-translate-y-2">
                      <div className="relative overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          {'popular' in item && item.popular && (
                            <Badge className="bg-orange-500 text-white border-0">
                              <Star className="w-3 h-3 mr-1" />
                              Beliebt
                            </Badge>
                          )}
                          {'new' in item && item.new && (
                            <Badge className="bg-green-500 text-white border-0">
                              NEU
                            </Badge>
                          )}
                          {'bestseller' in item && item.bestseller && (
                            <Badge className="bg-purple-500 text-white border-0">
                              Bestseller
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <CardContent className="p-4">
                        <h4 className="font-bold text-gray-900 mb-2">{item.name}</h4>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-blue-600">{item.price}</span>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Services Grid */}
              {category.services && (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.services.map((service, serviceIndex) => (
                    <Card key={serviceIndex} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="font-bold text-gray-900 mb-2">{service.name}</h4>
                            <p className="text-sm text-gray-600 mb-3">Dauer: {service.time}</p>
                          </div>
                          {service.urgent && <Badge className="bg-red-100 text-red-800">Express</Badge>}
                          {service.specialized && <Badge className="bg-blue-100 text-blue-800">E-Bike</Badge>}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-bold text-green-600">{service.price}</span>
                          <Button size="sm" variant="outline" className="border-blue-200 hover:bg-blue-50">
                            Buchen
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Fachberatung CTA */}
        <Card className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <MapPin className="w-10 h-10 text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4">💬 Fachberatung vor Ort</h3>
            <p className="text-green-100 mb-6 text-lg max-w-2xl mx-auto">
              Unsere Experten beraten dich persönlich zu allem rund ums Fahrrad. 
              Von der Auswahl des richtigen Zubehörs bis zur professionellen Wartung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-green-600 hover:bg-gray-100 font-semibold px-8"
              >
                Beratungstermin vereinbaren
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 font-semibold px-8"
              >
                Vor Ort vorbeikommen
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}