import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Bike, Zap, Mountain, Gauge, Heart, Star, ArrowRight, 
  Battery, Wifi, Shield, Award, TrendingUp
} from "lucide-react";

export default function ModernProducts() {
  const [selectedCategory, setSelectedCategory] = useState("e-bikes");

  const productCategories = [
    { id: "e-bikes", label: "E-Bikes", icon: Zap, count: 45 },
    { id: "mountainbikes", label: "Mountainbikes", icon: Mountain, count: 28 },
    { id: "citybikes", label: "Citybikes", icon: Bike, count: 35 },
    { id: "rennraeder", label: "Rennräder", icon: Gauge, count: 22 }
  ];

  const products = {
    "e-bikes": [
      {
        id: 1,
        name: "Falagro E-Premium 2025",
        subtitle: "Das ultimative E-Bike Erlebnis",
        price: 3499,
        originalPrice: 3799,
        rating: 4.9,
        reviews: 127,
        image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Bosch Performance CX", "625Wh Akku", "Automatik-Schaltung", "GPS Tracking"],
        badges: ["Bestseller", "2025 Model"],
        specs: {
          motor: "Bosch Performance CX (85Nm)",
          battery: "PowerTube 625Wh",
          range: "120+ km",
          weight: "24.5 kg"
        },
        trending: true,
        new: true
      },
      {
        id: 2,
        name: "Urban Explorer Pro",
        subtitle: "Perfekt für die Stadt",
        price: 2799,
        originalPrice: 2999,
        rating: 4.7,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Shimano Steps", "500Wh Akku", "LED-Integration", "Anti-Theft"],
        badges: ["Smart City"],
        specs: {
          motor: "Shimano Steps E6100",
          battery: "Integrated 500Wh",
          range: "100+ km",
          weight: "22.8 kg"
        },
        trending: false,
        new: false
      },
      {
        id: 3,
        name: "Mountain Beast E-MTB",
        subtitle: "Unbegrenzte Abenteuer",
        price: 4299,
        originalPrice: 4599,
        rating: 4.8,
        reviews: 64,
        image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Bosch CX Gen4", "750Wh Akku", "Full Suspension", "Dropper Post"],
        badges: ["Premium", "Trail Ready"],
        specs: {
          motor: "Bosch Performance CX Gen4",
          battery: "PowerTube 750Wh",
          range: "80+ km",
          weight: "26.2 kg"
        },
        trending: true,
        new: true
      }
    ],
    "mountainbikes": [
      {
        id: 4,
        name: "Trail Master Pro",
        subtitle: "Für anspruchsvolle Trails",
        price: 2299,
        originalPrice: 2499,
        rating: 4.6,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Carbon Rahmen", "Full Suspension", "Shimano XT", "Tubeless Ready"],
        badges: ["Carbon", "Pro Series"],
        specs: {
          frame: "Carbon Fiber",
          suspension: "150mm Travel",
          gears: "12-Speed Shimano XT",
          weight: "13.2 kg"
        },
        trending: false,
        new: false
      }
    ],
    "citybikes": [
      {
        id: 5,
        name: "City Comfort Elite",
        subtitle: "Komfort für jeden Tag",
        price: 899,
        originalPrice: 1099,
        rating: 4.5,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1544191696-15693072c5b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Komfort-Sattel", "7-Gang Nexus", "LED-Beleuchtung", "Gepäckträger"],
        badges: ["Klassiker", "Wartungsarm"],
        specs: {
          frame: "Aluminum",
          gears: "7-Gang Shimano Nexus",
          brakes: "Shimano Roller",
          weight: "16.5 kg"
        },
        trending: false,
        new: false
      }
    ],
    "rennraeder": [
      {
        id: 6,
        name: "Aero Speed Carbon",
        subtitle: "Aerodynamik trifft Performance",
        price: 3899,
        originalPrice: 4199,
        rating: 4.9,
        reviews: 78,
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Vollcarbon", "Shimano Ultegra", "Aero-Design", "Tubeless"],
        badges: ["Racing", "Aero"],
        specs: {
          frame: "Full Carbon Aero",
          gears: "2x11 Shimano Ultegra",
          wheels: "Carbon Aero Wheels",
          weight: "7.8 kg"
        },
        trending: true,
        new: true
      }
    ]
  };

  const handleAddToWishlist = (productId: number) => {
    console.log("Added to wishlist:", productId);
  };

  const handleQuickView = (productId: number) => {
    console.log("Quick view:", productId);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50" id="produkte">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            Premium Fahrräder 2025
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Entdecke unsere{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Top-Modelle
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Modernste Technologie, höchste Qualität und unschlagbare Performance - 
            finde dein perfektes Fahrrad aus über 130 Premium-Modellen
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-12">
          <TabsList className="grid w-full grid-cols-4 lg:w-2/3 mx-auto bg-white shadow-lg border border-gray-200">
            {productCategories.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all duration-300"
              >
                <div className="flex items-center gap-2">
                  <category.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{category.label}</span>
                  <Badge variant="outline" className="ml-2 text-xs">
                    {category.count}
                  </Badge>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {productCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products[category.id as keyof typeof products]?.map((product) => (
                  <Card key={product.id} className="group overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-0 hover:-translate-y-2">
                    <div className="relative overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {product.new && (
                          <Badge className="bg-green-500 text-white border-0 shadow-lg">
                            NEU 2025
                          </Badge>
                        )}
                        {product.trending && (
                          <Badge className="bg-orange-500 text-white border-0 shadow-lg">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                        {product.badges.map((badge, idx) => (
                          <Badge key={idx} variant="outline" className="bg-white/90 border-0 shadow-lg">
                            {badge}
                          </Badge>
                        ))}
                      </div>

                      {/* Quick Actions */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-10 h-10 p-0 bg-white/90 border-0 shadow-lg hover:bg-white"
                          onClick={() => handleAddToWishlist(product.id)}
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-10 h-10 p-0 bg-white/90 border-0 shadow-lg hover:bg-white"
                          onClick={() => handleQuickView(product.id)}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Price Tag */}
                      <div className="absolute bottom-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full">
                        <span className="font-bold">€{product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-xs line-through ml-2 opacity-80">
                            €{product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                        <p className="text-gray-600 text-sm mb-3">{product.subtitle}</p>
                        
                        <div className="flex items-center gap-2 mb-4">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium text-gray-700 ml-1">{product.rating}</span>
                          </div>
                          <span className="text-gray-400 text-sm">•</span>
                          <span className="text-sm text-gray-600">{product.reviews} Bewertungen</span>
                        </div>
                      </div>

                      {/* Key Features */}
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-1">
                          {product.features.slice(0, 3).map((feature, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs bg-blue-50 border-blue-200 text-blue-700">
                              {feature}
                            </Badge>
                          ))}
                          {product.features.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{product.features.length - 3} mehr
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Specs Grid */}
                      <div className="grid grid-cols-2 gap-3 mb-6 text-xs text-gray-600">
                        {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
                          <div key={key}>
                            <div className="font-medium text-gray-800 capitalize">{key}</div>
                            <div className="truncate">{value}</div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                          <Bike className="w-4 h-4 mr-2" />
                          Probefahrt
                        </Button>
                        <Button variant="outline" className="flex-1 border-blue-200 hover:bg-blue-50">
                          Details
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold mb-4">Noch nicht das Richtige gefunden?</h3>
              <p className="text-blue-100 mb-6 text-lg max-w-2xl mx-auto">
                Wir haben über 130 verschiedene Modelle auf Lager. 
                Vereinbare einen Termin und lass dich von unseren Experten beraten.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8"
                >
                  Alle Modelle ansehen
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold px-8"
                >
                  Beratungstermin buchen
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}