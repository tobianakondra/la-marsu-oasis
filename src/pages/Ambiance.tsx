import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";
import heroImage from "@/assets/hero-beach.jpg";
import poolImage from "@/assets/pool.jpg";
import restaurantImage from "@/assets/restaurant.jpg";

const testimonials = [
  {
    name: "Marie-Claire D.",
    location: "Paris, France",
    rating: 5,
    text: "Un véritable havre de paix ! L'accueil chaleureux du personnel, la vue imprenable sur l'océan et la cuisine délicieuse ont fait de notre séjour un moment inoubliable. Nous reviendrons sans hésiter.",
  },
  {
    name: "Jean-Pierre M.",
    location: "Dakar, Sénégal",
    rating: 5,
    text: "L'endroit parfait pour se ressourcer. La piscine, le spa et surtout la plage privée sont exceptionnels. Le personnel est aux petits soins. Un établissement qui mérite vraiment sa réputation.",
  },
  {
    name: "Sophie & Marc L.",
    location: "Lyon, France",
    rating: 4,
    text: "Nous avons passé notre lune de miel à La Marsu et ce fut magique. Le coucher de soleil depuis le restaurant est à couper le souffle. Une expérience authentique au Sénégal.",
  },
];

const galleryImages = [
  { src: heroImage, alt: "Plage de Cap Skirring" },
  { src: poolImage, alt: "Piscine de l'hôtel" },
  { src: restaurantImage, alt: "Restaurant en terrasse" },
];

const Ambiance = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src={heroImage}
          alt="Ambiance tropicale à Cap Skirring"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center px-4"
          >
            <span className="text-sand font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
              Ambiance & Service
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-6">
              L'art de vivre La Marsu
            </h1>
            <p className="text-cream/90 text-lg max-w-2xl mx-auto">
              Découvrez l'atmosphère unique de notre établissement
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-ocean font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
                Notre Philosophie
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-tight">
                Un hôtel calme et paisible pour un séjour ressourçant
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  À l'Hôtel La Marsu, nous croyons que le véritable luxe réside
                  dans la simplicité et l'authenticité. Loin de l'agitation
                  urbaine, notre établissement vous offre un cadre serein où le
                  temps semble suspendu.
                </p>
                <p>
                  Idéal pour un séjour détente en bord d'océan, La Marsu est
                  l'endroit parfait pour les couples en quête de romantisme, les
                  familles souhaitant partager des moments privilégiés, ou les
                  voyageurs en solo cherchant à se reconnecter avec eux-mêmes.
                </p>
                <p>
                  Le bruit des vagues, le chant des oiseaux tropicaux et la
                  brise océane seront vos compagnons tout au long de votre
                  séjour.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={poolImage}
                  alt="Piscine avec vue sur l'océan"
                  className="w-full h-80 lg:h-[450px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-sand-light">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-2"
            >
              <span className="text-ocean font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
                Notre Équipe
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-tight">
                Un personnel dévoué à votre bien-être
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Notre équipe professionnelle, attentive et à l'écoute, est le
                  cœur de l'expérience La Marsu. Chaque membre partage la même
                  passion : vous offrir un séjour parfait.
                </p>
                <p>
                  De l'accueil personnalisé à votre arrivée aux conseils pour
                  découvrir les trésors de la région, en passant par un service
                  discret mais toujours présent, notre personnel met tout en
                  œuvre pour répondre à vos attentes.
                </p>
                <p>
                  C'est cette attention aux détails qui nous vaut les
                  excellentes notes de nos voyageurs, avec une moyenne de 8,5/10
                  sur les principales plateformes de réservation.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-1"
            >
              <div className="rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={restaurantImage}
                  alt="Service au restaurant"
                  className="w-full h-80 lg:h-[450px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-ocean font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
              Témoignages
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Ce que disent nos hôtes
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              La satisfaction de nos clients est notre plus belle récompense
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-xl p-8 shadow-card relative"
              >
                <Quote className="w-10 h-10 text-ocean/20 absolute top-6 right-6" />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "text-gold fill-gold"
                          : "text-sand"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-medium text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-sand-light">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Moments capturés
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-xl overflow-hidden shadow-card"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ocean-deep text-cream text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-6">
              Prêt à vivre l'expérience La Marsu ?
            </h2>
            <p className="text-ocean-light/80 mb-8 max-w-xl mx-auto">
              Réservez votre séjour dès maintenant et laissez-vous porter par la
              magie de Cap Skirring.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Réserver maintenant
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ambiance;