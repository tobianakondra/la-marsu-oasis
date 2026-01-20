import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Accueil", path: "/" },
  { name: "Nos Services", path: "/services" },
  { name: "Ambiance", path: "/ambiance" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="relative z-50">
            <h1
              className={`font-serif text-2xl md:text-3xl font-semibold transition-colors duration-300 ${
                scrolled ? "text-foreground" : "text-cream"
              }`}
            >
              La Marsu
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-sans text-sm tracking-wide transition-colors duration-300 hover:opacity-80 ${
                  scrolled ? "text-foreground" : "text-cream"
                } ${
                  location.pathname === link.path
                    ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-current"
                    : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+221781403238"
              className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
                scrolled ? "text-foreground" : "text-cream"
              }`}
            >
              <Phone className="w-4 h-4" />
              +221 78 140 32 38
            </a>
            <Link to="/contact">
              <Button variant={scrolled ? "ocean" : "hero"} size="sm">
                Réserver
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden relative z-50 p-2 transition-colors duration-300 ${
              isOpen || scrolled ? "text-foreground" : "text-cream"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 top-0 bg-cream z-40 pt-24"
          >
            <div className="container mx-auto px-4">
              <div className="flex flex-col gap-6">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      className={`font-serif text-3xl transition-colors ${
                        location.pathname === link.path
                          ? "text-ocean"
                          : "text-foreground"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8"
                >
                  <a
                    href="tel:+221781403238"
                    className="flex items-center gap-3 text-muted-foreground mb-6"
                  >
                    <Phone className="w-5 h-5" />
                    +221 78 140 32 38
                  </a>
                  <Link to="/contact">
                    <Button variant="ocean" size="xl" className="w-full">
                      Réserver maintenant
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
