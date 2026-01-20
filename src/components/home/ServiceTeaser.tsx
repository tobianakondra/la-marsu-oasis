import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import roomImage from "@/assets/room.jpg";
import restaurantImage from "@/assets/restaurant.jpg";
import poolImage from "@/assets/pool.jpg";
import spaImage from "@/assets/spa.jpg";

const services = [
  {
    title: "Chambres",
    description:
      "Des chambres élégantes avec vue sur l'océan, climatisation et balcon privatif.",
    image: roomImage,
    link: "/services",
  },
  {
    title: "Restaurant & Bar",
    description:
      "Savourez une cuisine locale et internationale dans un cadre idyllique.",
    image: restaurantImage,
    link: "/services",
  },
  {
    title: "Piscine & Spa",
    description:
      "Détente absolue entre notre piscine à débordement et nos soins bien-être.",
    image: poolImage,
    link: "/services",
  },
  {
    title: "Bien-être",
    description:
      "Massages, soins du corps et salle de fitness pour un séjour ressourçant.",
    image: spaImage,
    link: "/services",
  },
];

const ServiceTeaser = () => {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-ocean font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
            Nos Prestations
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Une expérience unique
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez tous les services qui feront de votre séjour un moment
            inoubliable au bord de l'océan Atlantique.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={service.link}
                className="group block relative h-80 lg:h-96 rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-500"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end">
                  <h3 className="font-serif text-2xl lg:text-3xl text-cream mb-2">
                    {service.title}
                  </h3>
                  <p className="text-cream/80 text-sm lg:text-base mb-4 max-w-xs">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sand text-sm font-medium group-hover:gap-3 transition-all">
                    En savoir plus
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-ocean font-medium hover:gap-3 transition-all"
          >
            Voir tous nos services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceTeaser;
