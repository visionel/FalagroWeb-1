import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, MapPin, Users, Clock, Star, MessageCircle, Heart, Share2 } from "lucide-react";

export default function CommunitySection() {
  const events = [
    {
      id: 1,
      title: "E-Bike Tour durch das Münsterland",
      date: "2025-02-15",
      time: "10:00",
      location: "Falagro Gronau",
      participants: 12,
      maxParticipants: 15,
      difficulty: "Leicht",
      distance: "45 km",
      image: "https://images.unsplash.com/photo-1544191696-15693072c5b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      organizer: "Michael Dücker",
      price: "Kostenlos",
      description: "Entdecke die schönsten Routen des Münsterlandes mit unseren Premium E-Bikes"
    },
    {
      id: 2,
      title: "Fahrrad-Wartung Workshop",
      date: "2025-02-22",
      time: "14:00",
      location: "Falagro Werkstatt",
      participants: 8,
      maxParticipants: 10,
      difficulty: "Anfänger",
      duration: "3 Stunden",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      organizer: "Thomas Weber",
      price: "€29",
      description: "Lerne die Grundlagen der Fahrradwartung und -reparatur"
    },
    {
      id: 3,
      title: "Mountainbike Training",
      date: "2025-03-01",
      time: "16:00",
      location: "Bagno Park",
      participants: 6,
      maxParticipants: 12,
      difficulty: "Fortgeschritten",
      distance: "25 km",
      image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      organizer: "Sarah Klein",
      price: "€15",
      description: "Verbessere deine MTB-Technik auf anspruchsvollen Trails"
    }
  ];

  const testimonials = [
    {
      name: "Anna Schmidt",
      location: "Gronau",
      rating: 5,
      comment: "Fantastische E-Bike Tour! Michael hat uns die schönsten Ecken des Münsterlandes gezeigt.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b547?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      event: "E-Bike Tour Münsterland"
    },
    {
      name: "Peter Müller",
      location: "Enschede",
      rating: 5,
      comment: "Der Wartungsworkshop war super hilfreich. Jetzt kann ich mein Bike selbst pflegen!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      event: "Wartungs-Workshop"
    },
    {
      name: "Lisa Weber",
      location: "Gronau",
      rating: 5,
      comment: "Tolle Community! Die gemeinsamen Fahrten machen so viel Spaß.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      event: "MTB Training"
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('de-DE', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white" id="community">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-4 backdrop-blur-sm border border-blue-500/30">
            <Users className="w-4 h-4" />
            Falagro Community
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Erlebe{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Fahrrad-Community
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Werde Teil unserer leidenschaftlichen Fahrrad-Community. Events, Workshops und gemeinsame Touren warten auf dich!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Events */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Calendar className="w-6 h-6 text-blue-400" />
              Kommende Events
            </h3>
            
            <div className="space-y-6">
              {events.map((event) => (
                <Card key={event.id} className="group bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all duration-300 overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative">
                      <img 
                        src={event.image} 
                        alt={event.title}
                        className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-blue-600 text-white border-0">
                          {event.price}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                          {event.difficulty}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="md:w-2/3 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-white mb-2">{event.title}</h4>
                          <p className="text-gray-300 text-sm mb-3">{event.description}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-300">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-blue-400" />
                          <span>{formatDate(event.date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-400" />
                          <span>{event.time} Uhr</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-blue-400" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-400" />
                          <span>{event.participants}/{event.maxParticipants} Teilnehmer</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-blue-600 text-white text-xs">
                              {event.organizer.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-gray-300">von {event.organizer}</span>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                            <Heart className="w-4 h-4" />
                          </Button>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            Anmelden
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Community Stats & Testimonials */}
          <div className="space-y-8">
            {/* Community Stats */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  Community Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Aktive Mitglieder</span>
                  <span className="text-2xl font-bold text-blue-400">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Events diesen Monat</span>
                  <span className="text-2xl font-bold text-green-400">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Gefahrene Kilometer</span>
                  <span className="text-2xl font-bold text-yellow-400">45,321</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Durchschnittliche Bewertung</span>
                  <div className="flex items-center gap-1">
                    <span className="text-2xl font-bold text-orange-400">4.9</span>
                    <Star className="w-5 h-5 fill-orange-400 text-orange-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonials */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-blue-400" />
                  Community Feedback
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-start gap-3 mb-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} />
                        <AvatarFallback className="bg-blue-600 text-white text-sm">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-white text-sm">{testimonial.name}</span>
                          <span className="text-gray-400 text-xs">• {testimonial.location}</span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{testimonial.comment}</p>
                    <Badge variant="outline" className="mt-2 text-xs bg-blue-600/20 text-blue-300 border-blue-600/30">
                      {testimonial.event}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Join Community CTA */}
            <Card className="bg-gradient-to-br from-blue-600 to-purple-600 border-0">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">Werde Teil der Community!</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Erhalte Einladungen zu exklusiven Events und tausche dich mit anderen Fahrrad-Enthusiasten aus.
                </p>
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                  Jetzt beitreten
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}