import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bike, Zap, Mountain, Gauge, Heart, Star, ArrowRight } from "lucide-react";

export default function BikeConfigurator() {
  const [budget, setBudget] = useState([2500]);
  const [bikeType, setBikeType] = useState("");
  const [features, setFeatures] = useState<string[]>([]);

  const bikeTypes = [
    { value: "e-bike", label: "E-Bike", icon: Zap, description: "Elektrische Unterstützung für alle Strecken" },
    { value: "mountainbike", label: "Mountainbike", icon: Mountain, description: "Robust für Gelände und Trails" },
    { value: "citybike", label: "Citybike", icon: Bike, description: "Komfortabel für den Alltag" },
    { value: "rennrad", label: "Rennrad", icon: Gauge, description: "Schnell und aerodynamisch" }
  ];

  const availableFeatures = [
    "GPS Navigation", "Anti-Diebstahl", "Automatische Schaltung", 
    "Integrierte Beleuchtung", "Smartphone Integration", "Wartungsalarm"
  ];

  const recommendations = [
    {
      name: "Falagro E-Premium 2025",
      price: 2899,
      image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      features: ["Bosch Motor", "500Wh Akku", "GPS", "Anti-Diebstahl"],
      rating: 4.9,
      match: 95
    },
    {
      name: "Urban Explorer Pro",
      price: 2299,
      image: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      features: ["Shimano Schaltung", "Federgabel", "LED-Beleuchtung"],
      rating: 4.7,
      match: 88
    },
    {
      name: "City Comfort Elite",
      price: 1799,
      image: "https://images.unsplash.com/photo-1544191696-15693072c5b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      features: ["Komfort-Sattel", "7-Gang", "Gepäckträger"],
      rating: 4.8,
      match: 82
    }
  ];

  const toggleFeature = (feature: string) => {
    setFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50" id="konfigurator">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            Bike-Konfigurator 2025
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Finde dein{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              perfektes Bike
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Unser intelligenter Konfigurator hilft dir dabei, das ideale Fahrrad für deine Bedürfnisse zu finden
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Configuration Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Deine Wünsche</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Budget Slider */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">
                    Budget: €{budget[0].toLocaleString()}
                  </label>
                  <Slider
                    value={budget}
                    onValueChange={setBudget}
                    max={5000}
                    min={500}
                    step={100}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>€500</span>
                    <span>€5000+</span>
                  </div>
                </div>

                {/* Bike Type Selection */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">
                    Fahrrad-Typ
                  </label>
                  <Select value={bikeType} onValueChange={setBikeType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Wähle deinen Typ" />
                    </SelectTrigger>
                    <SelectContent>
                      {bikeTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <type.icon className="w-4 h-4" />
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Features */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">
                    Gewünschte Features
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableFeatures.map((feature) => (
                      <Badge
                        key={feature}
                        variant={features.includes(feature) ? "default" : "outline"}
                        className={`cursor-pointer transition-all duration-200 ${
                          features.includes(feature) 
                            ? "bg-blue-600 hover:bg-blue-700" 
                            : "hover:bg-blue-50"
                        }`}
                        onClick={() => toggleFeature(feature)}
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold">
                  <Zap className="w-4 h-4 mr-2" />
                  Empfehlungen anzeigen
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <div className="lg:col-span-2">
            <div className="grid gap-6">
              {recommendations.map((bike, index) => (
                <Card key={index} className="group overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative overflow-hidden">
                      <img 
                        src={bike.image} 
                        alt={bike.name}
                        className="w-full h-48 md:h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-green-500 text-white border-0">
                          {bike.match}% Match
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="md:w-2/3 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{bike.name}</h3>
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium text-gray-700 ml-1">{bike.rating}</span>
                            </div>
                            <span className="text-gray-400">•</span>
                            <span className="text-sm text-gray-600">Verfügbar</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">€{bike.price.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">inkl. MwSt.</div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {bike.features.map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                          <Heart className="w-4 h-4 mr-2" />
                          Probefahrt
                        </Button>
                        <Button variant="outline" className="flex-1 border-blue-200 hover:bg-blue-50">
                          Details ansehen
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Call to Action */}
            <Card className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Noch Fragen? Wir beraten dich gerne!</h3>
                <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                  Unser Expertenteam hilft dir dabei, das perfekte Fahrrad zu finden. 
                  Vereinbare jetzt einen kostenlosen Beratungstermin.
                </p>
                <Button 
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3"
                >
                  Beratungstermin vereinbaren
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}