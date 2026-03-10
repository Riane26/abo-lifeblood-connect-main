import { Link } from "react-router-dom";
import { Droplet, Mail, Phone, Facebook, Instagram, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Droplet className="w-5 h-5 text-primary-foreground fill-current" />
              </div>
              <span className="font-display text-2xl font-bold">ABO</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              L'application qui facilite le don de sang. Ensemble, faisons circuler la vie !
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61574991437086" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://whatsapp.com/channel/0029VbB9EoZ4SpkLwmQBaF3O" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link to="/a-propos" className="hover:text-primary transition-colors">À Propos</Link></li>
              <li><Link to="/application" className="hover:text-primary transition-colors">L'App ABO</Link></li>
              <li><Link to="/electrophorese" className="hover:text-primary transition-colors">Électrophorèse</Link></li>
              <li><Link to="/campagnes" className="hover:text-primary transition-colors">Campagnes</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Actions */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Agir</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/rendez-vous" className="hover:text-primary transition-colors">Prendre RDV</Link></li>
              <li><Link to="/ambassadeur" className="hover:text-primary transition-colors">Devenir Ambassadeur</Link></li>
              <li><Link to="/don" className="hover:text-primary transition-colors">Faire un Don</Link></li>
              <li><Link to="/partenaires" className="hover:text-primary transition-colors">Nos Partenaires</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-background/70">
              <a href="mailto:abocommunit@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                abocommunit@gmail.com
              </a>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Disponible sur WhatsApp
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center text-sm text-background/50">
          <p>© {new Date().getFullYear()} ABO — L'Application qui facilite le Don de Sang. Tous droits réservés.</p>
          <div className="mt-2 flex justify-center gap-4">
            <Link to="/mentions-legales" className="hover:text-primary transition-colors">Mentions légales</Link>
            <Link to="/confidentialite" className="hover:text-primary transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
