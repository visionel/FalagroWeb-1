import { Award, Users, MapPin, Heart, Clock, Star, CheckCircle, Target, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AboutSection() {
  const stats = [
    { icon: Award, value: "30+", label: "Jahre Erfahrung", description: "Gesammelte Expertise" },
    { icon: Users, value: "1.000+", label: "Zufriedene Kunden", description: "Vertrauen Sie uns" },
    { icon: Wrench, value: "2.500+", label: "Reparaturen", description: "Jährlich durchgeführt" },
    { icon: Star, value: "4.9/5", label: "Kundenbewertung", description: "Durchschnittliche Bewertung" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Leidenschaft",
      description: "Fahrräder sind unsere Leidenschaft - seit über 30 Jahren leben wir diese Begeisterung täglich."
    },
    {
      icon: Clock,
      title: "Zeit nehmen",
      description: "Unser Motto: Wir nehmen uns die Zeit, die Sie und Ihr Fahrrad verdienen."
    },
    {
      icon: Target,
      title: "Qualität",
      description: "Nur die besten Marken und höchste Servicequalität - das ist unser Anspruch."
    },
    {
      icon: CheckCircle,
      title: "Vertrauen",
      description: "Langfristige Kundenbeziehungen basieren auf Vertrauen und Zuverlässigkeit."
    }
  ];

  const team = [
    {
      name: "Michael Dücker",
      role: "Inhaber & Geschäftsführer",
      qualification: "Zweiradmechanik-Meister & Betriebswirt HWO",
      description: "Mit über 30 Jahren Erfahrung in der Fahrradbranche führt Michael das Unternehmen mit Herzblut und Expertise."
    },
    {
      name: "Unser Team",
      role: "Fachkräfte & Azubis",
      qualification: "Zweiradmechaniker & Verkaufsprofis",
      description: "Unser motiviertes Team aus erfahrenen Mechanikern und kompetenten Verkäufern sorgt für erstklassigen Service."
    }
  ];

  return (
    <section id="uber-uns" className="py-20 bg-gradient-to-b from-white to-falagro-gray-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-falagro-blue text-white px-4 py-2 mb-4">
            <Heart className="w-4 h-4 mr-2" />
            Seit 2018 in Gronau
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-falagro-gray mb-6" data-testid="about-title">
            Über Falagro
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="about-subtitle">
            Ihr vertrauensvoller Partner für hochwertige Fahrräder und professionellen Service in Gronau
          </p>
        </div>

        {/* Hero Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-poppins font-bold text-falagro-gray mb-6" data-testid="about-story-title">
              Unsere Geschichte
            </h3>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                <strong className="text-falagro-gray">"Zeit nehmen"</strong> - das ist unser Motto seit der Gründung 2018. 
                In unserem modernen Fahrradladen in der Gildehauser Straße 74 in Gronau leben wir diese Philosophie täglich.
              </p>
              <p>
                Mit über 30 Jahren gesammelter Erfahrung in der Fahrradbranche verstehen wir, dass jeder Kunde individuelle 
                Bedürfnisse hat. Ob Sportbegeisterter, Pendler oder Familie - wir finden gemeinsam die perfekte Lösung.
              </p>
              <p>
                Unser Anspruch ist es, nicht nur Fahrräder zu verkaufen, sondern langfristige Partnerschaften aufzubauen. 
                <strong className="text-falagro-blue"> Ihre Zufriedenheit ist unser Erfolg.</strong>
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Moderne Fahrradwerkstatt bei Falagro in Gronau" 
              className="rounded-2xl shadow-2xl w-full h-80 object-cover"
              data-testid="about-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-falagro-blue/20 to-transparent rounded-2xl"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span className="font-medium">Gildehauser Str. 74, Gronau</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-0 text-center" data-testid={`stat-card-${index}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-falagro-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-white h-8 w-8" />
                  </div>
                  <div className="text-3xl font-poppins font-bold text-falagro-gray mb-2">{stat.value}</div>
                  <div className="font-semibold text-falagro-gray mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-600">{stat.description}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-poppins font-bold text-falagro-gray text-center mb-12" data-testid="about-values-title">
            Unsere Werte
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center group" data-testid={`value-card-${index}`}>
                  <div className="w-20 h-20 bg-gradient-to-br from-falagro-blue to-falagro-blue-light rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <IconComponent className="text-white h-10 w-10" />
                  </div>
                  <h4 className="text-xl font-poppins font-semibold text-falagro-gray mb-3">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="text-3xl font-poppins font-bold text-falagro-gray mb-8" data-testid="about-team-title">
              Unser Team
            </h3>
            <div className="space-y-6">
              {team.map((member, index) => (
                <Card key={index} className="bg-white rounded-2xl shadow-lg border-0" data-testid={`team-member-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-falagro-blue to-falagro-blue-light rounded-full flex items-center justify-center flex-shrink-0">
                        <Users className="text-white h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-poppins font-semibold text-falagro-gray mb-1">
                          {member.name}
                        </h4>
                        <div className="text-falagro-blue font-medium mb-2">{member.role}</div>
                        <div className="text-sm text-gray-600 mb-3 font-medium">{member.qualification}</div>
                        <p className="text-gray-700 text-sm leading-relaxed">{member.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {/* Mission */}
            <Card className="bg-gradient-to-r from-falagro-blue to-falagro-blue-light text-white rounded-2xl shadow-xl border-0">
              <CardContent className="p-8">
                <h4 className="text-2xl font-poppins font-bold mb-4">Unsere Mission</h4>
                <p className="text-lg leading-relaxed opacity-95">
                  Wir möchten jedem Kunden die Freude am Radfahren vermitteln - durch hochwertige Produkte, 
                  kompetente Beratung und erstklassigen Service. Ihr Fahrrad soll Sie zuverlässig und sicher 
                  durch den Alltag oder bei sportlichen Herausforderungen begleiten.
                </p>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="bg-white rounded-2xl shadow-lg border-0">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <MapPin className="text-falagro-blue h-6 w-6 mr-3" />
                  <h4 className="text-xl font-poppins font-semibold text-falagro-gray">Unser Standort</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Mitten im Herzen von Gronau finden Sie unseren modernen Fahrradladen. Die verkehrsgünstige 
                  Lage in der Gildehauser Straße macht uns leicht erreichbar - ob zu Fuß, mit dem Auto oder 
                  natürlich mit dem Fahrrad.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div><strong>Adresse:</strong> Gildehauser Str. 74, 48599 Gronau</div>
                  <div><strong>Parken:</strong> Kostenlose Parkplätze vor dem Geschäft</div>
                  <div><strong>ÖPNV:</strong> Bushaltestelle in 200m Entfernung</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-falagro-gray-light to-white rounded-2xl p-8 lg:p-12">
          <h3 className="text-3xl font-poppins font-bold text-falagro-gray mb-4" data-testid="about-cta-title">
            Lernen Sie uns kennen!
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Besuchen Sie uns in Gronau und überzeugen Sie sich selbst von unserer Beratungsqualität und 
            unserem umfassenden Service. Wir laden Sie herzlich auf einen Kaffee ein!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#kontakt" 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center px-8 py-4 bg-falagro-blue text-white rounded-xl font-semibold hover:bg-falagro-blue-light transition-colors"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Jetzt besuchen
            </a>
            <a 
              href="tel:025621889817" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-falagro-blue text-falagro-blue rounded-xl font-semibold hover:bg-falagro-blue hover:text-white transition-colors"
            >
              Anrufen: 02562 1889817
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}