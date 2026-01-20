import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import poolImage from "@/assets/pool.jpg";

const AboutTeaser = () => {
  return (
    <section className="py-24 lg:py-32 bg-sand-light">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={poolImage}
                alt="Piscine de l'hôtel La Marsu au coucher du soleil"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
            </div>
            {/* Rating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-cream rounded-xl shadow-elevated p-6"
            >
              <div className="flex items-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < 4 ? "text-gold fill-gold" : "text-sand"
                    }`}
                  />
                ))}
              </div>
              <p className="font-serif text-2xl text-foreground font-semibold">
                8.5<span className="text-lg text-muted-foreground">/10</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Note des voyageurs
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ocean font-sans text-sm tracking-[0.2em] uppercase mb-4 block">
              Notre Philosophie
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
              Un havre de paix au bord de l'océan
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Niché à Cap Randoulène, l'Hôtel La Marsu vous offre une expérience
              unique où le luxe rencontre l'authenticité sénégalaise. À deux pas
              de l'une des plus belles plages de Cap Skirring, notre
              établissement est l'endroit idéal pour un séjour détente en bord
              d'océan.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Notre équipe professionnelle, attentive et à l'écoute, veille à ce
              que chaque moment de votre séjour soit parfait. De la terrasse
              avec vue mer au spa apaisant, chaque détail est pensé pour votre
              bien-être.
            </p>
            <Link
              to="/ambiance"
              className="inline-flex items-center gap-2 text-ocean font-medium hover:gap-3 transition-all"
            >
              Découvrir notre ambiance
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeaser;
