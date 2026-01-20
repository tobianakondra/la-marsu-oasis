import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-beach.jpg";

const CTASection = () => {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Plage de Cap Skirring"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ocean-deep/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sand font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
            Réservez maintenant
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream mb-6 leading-tight max-w-3xl mx-auto">
            Prêt à vivre une expérience inoubliable ?
          </h2>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto mb-10">
            Offrez-vous le luxe d'un séjour en bord de mer dans l'un des plus
            beaux endroits du Sénégal. Notre équipe est prête à vous accueillir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Réserver votre séjour
              </Button>
            </Link>
            <a
              href="https://wa.me/221781403238"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="heroOutline" size="xl">
                Nous contacter
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
