import Layout from "@/components/Layout";
import { Handshake, Globe, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import partenairesHero from "@/assets/partenaires-hero.jpg";

const partners = [
  { name: "Hôpital National de Niamey", type: "Santé" },
  { name: "Croix-Rouge Niger", type: "ONG" },
  { name: "UNICEF Afrique de l'Ouest", type: "International" },
  { name: "OMS Bureau Régional", type: "International" },
  { name: "Centre de Transfusion Dakar", type: "Santé" },
  { name: "Association des Jeunes Volontaires", type: "Communautaire" },
];

const advantages = [
  "Visibilité sur notre site, application et réseaux sociaux",
  "Association à un projet d'impact social fort",
  "Engagement sociétal et responsabilité sociale",
  "Rapports d'impact réguliers et transparents",
  "Co-branding lors des campagnes et événements",
];

const PartenairesPage = () => {
  return (
    <Layout>
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={partenairesHero} alt="Partenariat et collaboration pour le don de sang" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
            Nos <span className="text-primary">Partenaires</span>
          </h1>
          <p className="text-xl text-background/80 leading-relaxed">
            Ensemble, nous bâtissons une chaîne de solidarité pour le don de sang en Afrique et dans le monde.
          </p>
        </div>
      </section>

      {/* Logos */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((p) => (
              <div key={p.name} className="bg-card border border-border rounded-2xl p-8 text-center shadow-soft hover:shadow-blood transition-shadow">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Handshake className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-1">{p.name}</h3>
                <span className="text-sm text-primary">{p.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous soutenir */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8 text-center">Pourquoi nous soutenir</h2>
          <div className="bg-card rounded-2xl p-8 shadow-soft">
            <ul className="space-y-3">
              {advantages.map((a) => (
                <li key={a} className="flex items-start gap-3 text-muted-foreground">
                  <Heart className="w-4 h-4 text-primary shrink-0 mt-1" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero text-primary-foreground text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <Globe className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h2 className="font-display text-3xl font-bold mb-4">Devenez partenaire</h2>
          <p className="opacity-80 mb-8">Vous représentez une entreprise, ONG, institution ou média ? Rejoignez-nous pour amplifier l'impact d'ABO.</p>
          <Link to="/contact">
            <Button size="lg" className="bg-background text-primary hover:bg-background/90 font-bold shadow-soft">
              Nous contacter <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default PartenairesPage;
