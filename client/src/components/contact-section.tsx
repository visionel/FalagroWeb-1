import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Fehler",
        description: "Bitte füllen Sie alle Felder aus.",
        variant: "destructive"
      });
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
      return;
    }
    
    // Success message
    toast({
      title: "Nachricht gesendet",
      description: "Vielen Dank für Ihre Nachricht! Wir melden uns so schnell wie möglich bei Ihnen."
    });
    
    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="kontakt" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-falagro-gray mb-4" data-testid="contact-title">
            Kontakt
          </h2>
          <p className="text-lg text-gray-600" data-testid="contact-subtitle">
            Wir freuen uns auf Ihren Besuch
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="bg-falagro-gray-light p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-poppins font-semibold text-falagro-gray mb-6" data-testid="contact-info-title">
                Besuchen Sie uns
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4" data-testid="contact-address">
                  <MapPin className="text-falagro-blue mt-1 h-5 w-5" />
                  <div>
                    <strong>Adresse:</strong><br />
                    Gildehauser Str. 74<br />
                    48599 Gronau
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-phone">
                  <Phone className="text-falagro-blue h-5 w-5" />
                  <div>
                    <strong>Telefon:</strong><br />
                    <a href="tel:025621889817" className="text-falagro-blue hover:text-falagro-blue-light">
                      02562 1889817
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-email">
                  <Mail className="text-falagro-blue h-5 w-5" />
                  <div>
                    <strong>E-Mail:</strong><br />
                    <a href="mailto:falagro@web.de" className="text-falagro-blue hover:text-falagro-blue-light">
                      falagro@web.de
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white border border-gray-200 p-8 rounded-xl">
              <h3 className="text-xl font-poppins font-semibold text-falagro-gray mb-6" data-testid="contact-form-title">
                Nachricht senden
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                    data-testid="input-name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-Mail
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                    data-testid="input-email"
                  />
                </div>
                
                <div>
                  <Label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Nachricht
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                    data-testid="input-message"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-falagro-blue text-white hover:bg-falagro-blue-light"
                  data-testid="button-submit"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Nachricht senden
                </Button>
              </form>
            </div>
          </div>

          {/* Google Maps */}
          <div>
            <div className="h-96 lg:h-full rounded-xl overflow-hidden shadow-lg" data-testid="google-maps">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2468.123456789!2d7.0234567!3d52.2123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGildehauser%20Str.%2074%2C%2048599%20Gronau!5e0!3m2!1sde!2sde!4v1234567890123"
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Falagro Fahrradladen Gronau Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
