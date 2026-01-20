import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { MapPin, Bed, UtensilsCrossed, Waves, Sparkles, Wifi, Car, Dumbbell } from "lucide-react";
import roomImage from "@/assets/room.jpg";
import restaurantImage from "@/assets/restaurant.jpg";
import poolImage from "@/assets/pool.jpg";
import spaImage from "@/assets/spa.jpg";

const services = [
  {
    icon: MapPin,
    title: "Localisation exceptionnelle",
    description:
      "Situé à Cap Randoulène, à deux pas de l'une des plus belles plages de Cap Skirring. Profitez d'un accès direct à une plage de sable fin baignée par les eaux turquoise de l'océan Atlantique.",
    features: ["Accès plage privée", "Vue sur l'océan", "Cadre tropical préservé"],
  },
  {
    icon: Bed,
    title: "Chambres",
    description:
      "Nos chambres spacieuses et élégantes vous offrent tout le confort nécessaire pour un séjour inoubliable. Décorées avec goût dans un style tropical chic.",
    features: [
      "Chambres climatisées",
      "Salle de bain privée",
      "Balcon avec vue mer (selon catégorie)",
      "Literie haut de gamme",
    ],
    image: roomImage,
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant & Bar",
    description:
      "Notre restaurant vous propose une cuisine savoureuse mêlant spécialités locales sénégalaises et plats internationaux. Produits frais et poissons du jour.",
    features: [
      "Cuisine locale et internationale",
      "Poissons et fruits de mer frais",
      "Bar avec cocktails",
      "Espaces extérieurs",
    ],
    image: restaurantImage,
  },
  {
    icon: Waves,
    title: "Piscine & Extérieurs",
    description:
      "Détendez-vous au bord de notre piscine entourée de jardins tropicaux luxuriants. Un véritable oasis de tranquillité.",
    features: [
      "Piscine",
      "Jardins tropicaux",
      "Terrasse avec transats",
      "Accès plage privée",
    ],
    image: poolImage,
  },
  {
    icon: Sparkles,
    title: "Bien-être & Spa",
    description:
      "Offrez-vous un moment de pure détente avec nos soins bien-être. Massages traditionnels et soins du corps dans un cadre apaisant.",
    features: [
      "Massages relaxants",
      "Soins du corps",
      "Espace détente",
    ],
    image: spaImage,
  },
];

const additionalServices = [
  { icon: Wifi, title: "Wifi gratuit", description: "Connexion haut débit dans tout l'établissement" },
  { icon: Car, title: "Navette aéroport", description: "Service de transfert depuis l'aéroport de Cap Skirring" },
  { icon: Dumbbell, title: "Salle de fitness", description: "Équipements modernes pour rester en forme" },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-sand-light">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-ocean font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
              Nos Services
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Ce qu'on y trouve
            </h1>
            <p className="text-muted-foreground text-lg">
              Découvrez l'ensemble des services et prestations qui font de
              l'Hôtel La Marsu un lieu d'exception pour votre séjour à Cap
              Skirring.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-ocean/10 text-ocean mb-6">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-ocean" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image */}
                {service.image && (
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-80 lg:h-[450px] object-cover"
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-sand-light">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Services additionnels
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tout est pensé pour votre confort
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-cream rounded-xl p-8 shadow-card text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-ocean/10 text-ocean mb-4">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;