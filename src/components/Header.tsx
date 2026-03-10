import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Droplet, Phone, Mail, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Accueil", path: "/" },
  { label: "À Propos", path: "/a-propos" },
  { label: "L'App ABO", path: "/application" },
  { label: "Électrophorèse", path: "/electrophorese" },
  { label: "Campagnes", path: "/campagnes" },
  { label: "Blog", path: "/blog" },
  { label: "Partenaires", path: "/partenaires" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container mx-auto px-4 flex items-center justify-between h-8">
          <div className="flex items-center gap-4">
            <a href="tel:+000000000" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
              <Phone className="w-3 h-3" />
              <span className="hidden sm:inline">+229 66 45 89 72</span>
            </a>
            <a href="mailto:contact@abo.org" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
              <Mail className="w-3 h-3" />
              <span className="hidden sm:inline">abocommunit@gmail.com</span>
            </a>
          </div>
          <Link to="/login" className="flex items-center gap-1 hover:opacity-80 transition-opacity font-medium">
            <LogIn className="w-3 h-3" />
            Se connecter
          </Link>
        </div>
      </div>

      {/* Main Nav */}
      <div className="bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 flex items-center justify-between h-14 lg:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-14 h-14 rounded-full  flex items-center justify-center shadow-blood group-hover:scale-110 transition-transform">
              <img 
                src={logo} 
                alt="Logo ABO" 
                className="w-20 h-20 object-contain" 
              />
            </div>
            <span className="font-display text-xl font-bold text-foreground">ABO</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link to="/rendez-vous" className="hidden sm:block">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-blood font-semibold">
                Je donne mon sang
              </Button>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-secondary text-foreground"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden bg-background border-t border-border animate-slide-up">
            <nav className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/rendez-vous" onClick={() => setIsOpen(false)}>
                <Button className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-blood font-semibold">
                  Je donne mon sang
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
