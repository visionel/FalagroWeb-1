import { useState } from "react";
import { MapPin, Phone, Mail, Send, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const openingHours = [
    { day: "Montag - Freitag", hours: "9:00 - 18:00" },
    { day: "Samstag", hours: "9:00 - 16:00" },
    { day: "Sonntag", hours: "Geschlossen" }
  ];

  const services = [
    "Beratung für Neukauf",
    "Reparatur & Wartung",
    "E-Bike Service",
    "Ergonomieberatung",
    "Probefahrt vereinbaren",
    "Sonstiges"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Fehler",
        description: "Bitte füllen Sie alle Pflichtfelder aus.",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Fehler",
        description: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Success message
    toast({
      title: "Nachricht gesendet!",
      description: "Vielen Dank für Ihre Nachricht! Wir melden uns innerhalb von 24 Stunden bei Ihnen."
    });
    
    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "", service: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="kontakt" className="py-20 bg-gradient-to-b from-white to-falagro-gray-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-falagro-gray mb-6" data-testid="contact-title">
            Kontakt & Beratung
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="contact-subtitle">
            Wir freuen uns auf Ihren Besuch! Vereinbaren Sie einen Termin oder besuchen Sie uns spontan.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-white rounded-2xl shadow-lg border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-poppins font-semibold text-falagro-gray mb-6" data-testid="contact-info-title">
                  Besuchen Sie uns
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4" data-testid="contact-address">
                    <div className="w-12 h-12 bg-falagro-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-falagro-blue h-6 w-6" />
                    </div>
                    <div>
                      <strong className="text-falagro-gray">Adresse:</strong><br />
                      <span className="text-gray-600">
                        Gildehauser Str. 74<br />
                        48599 Gronau (Westfalen)
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-phone">
                    <div className="w-12 h-12 bg-falagro-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="text-falagro-blue h-6 w-6" />
                    </div>
                    <div>
                      <strong className="text-falagro-gray">Telefon:</strong><br />
                      <a 
                        href="tel:025621889817" 
                        className="text-falagro-blue hover:text-falagro-blue-light transition-colors"
                      >
                        02562 1889817
                      </a><br />
                      <span className="text-sm text-gray-500">Für Notfälle 24/7 erreichbar</span>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-email">
                    <div className="w-12 h-12 bg-falagro-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="text-falagro-blue h-6 w-6" />
                    </div>
                    <div>
                      <strong className="text-falagro-gray">E-Mail:</strong><br />
                      <a 
                        href="mailto:falagro@web.de" 
                        className="text-falagro-blue hover:text-falagro-blue-light transition-colors"
                      >
                        falagro@web.de
                      </a><br />
                      <span className="text-sm text-gray-500">Antwort binnen 24h garantiert</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Opening Hours */}
            <Card className="bg-gradient-to-r from-falagro-blue to-falagro-blue-light text-white rounded-2xl shadow-lg border-0">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Clock className="h-6 w-6 mr-3" />
                  <h3 className="text-xl font-poppins font-semibold">Öffnungszeiten</h3>
                </div>
                <div className="space-y-3">
                  {openingHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium">{schedule.day}</span>
                      <span className="opacity-90">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    <span className="font-medium">Spontane Besuche willkommen!</span>
                  </div>
                  <p className="text-sm opacity-90">Für umfassende Beratung empfehlen wir einen Termin</p>
                </div>
              </CardContent>
            </Card>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-lg" data-testid="google-maps">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2467.8796534!2d7.0303727!3d52.2108842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b9ba8c8a8a8a8a%3A0x8a8a8a8a8a8a8a8a!2sGildehauser%20Str.%2074%2C%2048599%20Gronau!5e0!3m2!1sde!2sde!4v1234567890123"
                width="100%" 
                height="300" 
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Falagro Fahrradladen Gronau - Anfahrt"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="bg-white rounded-2xl shadow-lg border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-poppins font-semibold text-falagro-gray mb-6" data-testid="contact-form-title">
                  Nachricht senden
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Name *
                      </Label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full"
                        placeholder="Ihr vollständiger Name"
                        data-testid="input-name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Telefon
                      </Label>
                      <Input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full"
                        placeholder="Für Rückfragen"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-Mail *
                    </Label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="ihre.email@beispiel.de"
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Gewünschter Service
                    </Label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-falagro-blue focus:border-transparent"
                      data-testid="select-service"
                    >
                      <option value="">Bitte wählen...</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Nachricht *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="Beschreiben Sie Ihr Anliegen, gewünschte Termine oder spezielle Wünsche..."
                      data-testid="input-message"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-falagro-blue text-white hover:bg-falagro-blue-light transition-all duration-200 py-3 text-lg font-semibold rounded-xl"
                    data-testid="button-submit"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Wird gesendet...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Nachricht senden
                      </>
                    )}
                  </Button>

                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <AlertCircle className="h-4 w-4 text-falagro-blue" />
                    <span>Wir antworten innerhalb von 24 Stunden</span>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Contact Actions */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Button
              onClick={() => window.open("tel:025621889817", "_self")}
              variant="outline"
              size="lg"
              className="h-20 bg-white border-falagro-blue text-falagro-blue hover:bg-falagro-blue hover:text-white transition-all duration-200"
            >
              <Phone className="mr-3 h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">Sofort anrufen</div>
                <div className="text-sm opacity-80">02562 1889817</div>
              </div>
            </Button>

            <Button
              onClick={() => window.open("mailto:falagro@web.de", "_self")}
              variant="outline"
              size="lg"
              className="h-20 bg-white border-falagro-blue text-falagro-blue hover:bg-falagro-blue hover:text-white transition-all duration-200"
            >
              <Mail className="mr-3 h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">E-Mail schreiben</div>
                <div className="text-sm opacity-80">falagro@web.de</div>
              </div>
            </Button>

            <Button
              onClick={() => {
                const element = document.getElementById("start");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              variant="outline"
              size="lg"
              className="h-20 bg-white border-falagro-blue text-falagro-blue hover:bg-falagro-blue hover:text-white transition-all duration-200"
            >
              <MapPin className="mr-3 h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">Spontan besuchen</div>
                <div className="text-sm opacity-80">Wir laden Sie ein!</div>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}