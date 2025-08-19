import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="uber-uns" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-falagro-gray mb-4" data-testid="about-title">
            Über uns
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto" data-testid="about-description">
            Gegründet 2018, unter der Leitung von Michael Dücker (Zweiradmechanik-Meister & Betriebswirt HWO). 
            Unser Nahversorgungszentrum-Konzept bringt Ihnen erstklassige Fahrradberatung direkt vor Ihre Haustür.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://pixabay.com/get/gddbab2ffc42e411ec0973ee7012b9e80d009384f8863eb4cf80a0984f0b0593a8c8b85546a238e0fc5fbff2f2ea9ff3e962fc874dee3526de8b7f75ab6ee04b4_1280.jpg" 
              alt="Experienced bike mechanic at work" 
              className="rounded-xl shadow-lg"
              data-testid="about-image"
            />
          </div>
          <div>
            <div className="bg-falagro-gray-light p-8 rounded-xl">
              <h3 className="text-2xl font-poppins font-semibold text-falagro-gray mb-4" data-testid="about-motto">
                Zeit nehmen - das ist unser Motto
              </h3>
              <p className="text-gray-700 mb-6" data-testid="about-service-description">
                Wir laden Sie herzlich auf eine Tasse Kaffee ein und nehmen uns die Zeit für eine umfassende Beratung. 
                Bei uns stehen Sie und Ihre Bedürfnisse im Mittelpunkt.
              </p>
              <div className="space-y-3">
                <div className="flex items-center" data-testid="feature-consultation">
                  <CheckCircle className="text-falagro-blue mr-3 h-5 w-5" />
                  <span>Persönliche Beratung</span>
                </div>
                <div className="flex items-center" data-testid="feature-workshop">
                  <CheckCircle className="text-falagro-blue mr-3 h-5 w-5" />
                  <span>Kompetente Werkstatt</span>
                </div>
                <div className="flex items-center" data-testid="feature-partnership">
                  <CheckCircle className="text-falagro-blue mr-3 h-5 w-5" />
                  <span>Vertrauensvolle Partnerschaft</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
