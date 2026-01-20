import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-ocean-deep text-cream">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-serif text-3xl font-semibold mb-4">La Marsu</h2>
            <p className="text-ocean-light/80 text-sm leading-relaxed mb-6">
              Le luxe paisible en bord de mer à Cap Skirring. Vivez une
              expérience unique au cœur du Sénégal.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-ocean-light/80 hover:text-cream transition-colors text-sm"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-ocean-light/80 hover:text-cream transition-colors text-sm"
                >
                  Nos Services
                </Link>
              </li>
              <li>
                <Link
                  to="/ambiance"
                  className="text-ocean-light/80 hover:text-cream transition-colors text-sm"
                >
                  Ambiance
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-ocean-light/80 hover:text-cream transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6">Services</h3>
            <ul className="space-y-3 text-sm text-ocean-light/80">
              <li>Chambres avec vue mer</li>
              <li>Restaurant & Bar</li>
              <li>Piscine & Spa</li>
              <li>Accès plage privée</li>
              <li>Navette aéroport</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sand mt-0.5 flex-shrink-0" />
                <span className="text-sm text-ocean-light/80">
                  Cap Randoulène, Cap Skirring, Sénégal
                </span>
              </li>
              <li>
                <a
                  href="tel:+221781403238"
                  className="flex items-center gap-3 text-sm text-ocean-light/80 hover:text-cream transition-colors"
                >
                  <Phone className="w-5 h-5 text-sand flex-shrink-0" />
                  +221 78 140 32 38
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@lamarsu.com"
                  className="flex items-center gap-3 text-sm text-ocean-light/80 hover:text-cream transition-colors"
                >
                  <Mail className="w-5 h-5 text-sand flex-shrink-0" />
                  contact@lamarsu.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-ocean-light/60">
            © {new Date().getFullYear()} Hôtel La Marsu. Tous droits réservés.
          </p>
          <p className="text-sm text-ocean-light/60">
            Conçu avec ❤️ au Sénégal
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
