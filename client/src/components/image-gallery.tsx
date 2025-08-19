import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ImageGallery() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const images = [
    {
      src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Premium Rennrad für Sportbegeisterte",
      category: "Rennräder",
      title: "Hochleistungs-Rennräder"
    },
    {
      src: "https://images.unsplash.com/photo-1544191696-15693072c5b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Modernes E-Bike für den Alltag",
      category: "E-Bikes",
      title: "E-Mobilität der Zukunft"
    },
    {
      src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Robustes Mountainbike für Abenteuer",
      category: "Mountainbikes",
      title: "Abenteuer ohne Grenzen"
    },
    {
      src: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Komfortables Cityrad für den städtischen Verkehr",
      category: "Citybikes",
      title: "Urbane Mobilität"
    },
    {
      src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Sicheres Kinderfahrrad mit Schutzausrüstung",
      category: "Kinderräder",
      title: "Sicherheit für die Kleinen"
    },
    {
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Professionelle Fahrradreparatur und Wartung",
      category: "Service",
      title: "Meisterhafte Wartung"
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  // Auto-advance images
  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(nextImage, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlay, nextImage]);

  return (
    <section className="py-20 bg-gradient-to-b from-falagro-gray-light to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-falagro-gray mb-6" data-testid="gallery-title">
            Unsere Fahrrad-Galerie
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="gallery-subtitle">
            Entdecken Sie unsere vielfältige Auswahl an hochwertigen Fahrrädern für jeden Bedarf
          </p>
        </div>

        {/* Main Image Carousel */}
        <div className="relative max-w-5xl mx-auto mb-12">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src={images[currentImage].src}
              alt={images[currentImage].alt}
              className="w-full h-96 lg:h-[600px] object-cover transition-all duration-500"
              data-testid="gallery-main-image"
            />
            
            {/* Overlay with info */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 mb-3">
                {images[currentImage].category}
              </Badge>
              <h3 className="text-2xl lg:text-3xl font-poppins font-bold mb-2">
                {images[currentImage].title}
              </h3>
              <p className="text-lg opacity-90">
                {images[currentImage].alt}
              </p>
            </div>

            {/* Navigation Buttons */}
            <Button
              onClick={prevImage}
              size="icon"
              variant="ghost"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full"
              data-testid="gallery-prev"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              onClick={nextImage}
              size="icon"
              variant="ghost"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full"
              data-testid="gallery-next"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Auto-play control */}
            <Button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              size="icon"
              variant="ghost"
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full"
              data-testid="gallery-autoplay"
            >
              {isAutoPlay ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
          </div>

          {/* Image Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentImage ? 'bg-falagro-blue scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                data-testid={`gallery-indicator-${index}`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`relative rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 ${
                index === currentImage ? 'ring-4 ring-falagro-blue shadow-xl' : 'hover:shadow-lg'
              }`}
              data-testid={`gallery-thumbnail-${index}`}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-24 lg:h-32 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-2 left-2 text-white">
                <div className="text-xs font-medium">{image.category}</div>
              </div>
              {index === currentImage && (
                <div className="absolute inset-0 bg-falagro-blue/20 border-2 border-falagro-blue rounded-xl"></div>
              )}
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-falagro-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">6+</span>
            </div>
            <h4 className="font-semibold text-falagro-gray mb-2">Kategorien</h4>
            <p className="text-gray-600 text-sm">Von Rennrädern bis Kinderfahrrädern</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-falagro-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">100+</span>
            </div>
            <h4 className="font-semibold text-falagro-gray mb-2">Modelle</h4>
            <p className="text-gray-600 text-sm">Große Auswahl für jeden Bedarf</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-falagro-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">30+</span>
            </div>
            <h4 className="font-semibold text-falagro-gray mb-2">Marken</h4>
            <p className="text-gray-600 text-sm">Premium-Hersteller aus aller Welt</p>
          </div>
        </div>
      </div>
    </section>
  );
}