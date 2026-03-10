import Layout from "@/components/Layout";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import campagnesHero from "@/assets/campagnes-hero.jpg";

const upcoming = [
  { title: "Campagne de don de sang — Niamey", date: "15 Mars 2026", location: "Place de la République, Niamey", desc: "Grande campagne de collecte ouverte à tous. Venez donner votre sang et sauver des vies !" },
  { title: "Sensibilisation sur les campus — Dakar", date: "22 Mars 2026", location: "Université Cheikh Anta Diop, Dakar", desc: "Session de sensibilisation auprès des étudiants sur l'importance du don de sang." },
  { title: "Journée mondiale du donneur de sang", date: "14 Juin 2026", location: "Plusieurs villes d'Afrique", desc: "Célébrons ensemble les donneurs du monde entier avec des actions sur tout le continent." },
];

const past = [
  { title: "Campagne inaugurale ABO — Niamey", date: "Janvier 2026", result: "150 donneurs mobilisés" },
  { title: "Atelier électrophorèse — Dakar", date: "Décembre 2025", result: "200 tests réalisés" },
];

const CampagnesPage = () => {
  return (
    <Layout>
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={campagnesHero} alt="Grande campagne de don de sang sur un campus universitaire africain" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
            Campagnes & <span className="text-primary">Événements</span>
          </h1>
          <p className="text-xl text-background/80">
            Retrouvez nos prochaines campagnes de don de sang et événements de sensibilisation.
          </p>
        </div>
      </section>

      {/* Upcoming */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8">Campagnes à venir</h2>
          <div className="space-y-6">
            {upcoming.map((event) => (
              <div key={event.title} className="bg-card border border-border rounded-2xl p-8 shadow-soft hover:shadow-blood transition-shadow">
                <div className="flex flex-wrap gap-4 mb-3 text-sm">
                  <span className="flex items-center gap-1 text-primary font-medium"><Calendar className="w-4 h-4" /> {event.date}</span>
                  <span className="flex items-center gap-1 text-muted-foreground"><MapPin className="w-4 h-4" /> {event.location}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{event.title}</h3>
                <p className="text-muted-foreground mb-4">{event.desc}</p>
                <Link to="/rendez-vous">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 font-semibold text-sm">
                    S'inscrire <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past events */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8">Archives</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {past.map((event) => (
              <div key={event.title} className="bg-card rounded-xl p-6 shadow-soft">
                <div className="text-sm text-primary font-medium mb-2">{event.date}</div>
                <h3 className="font-display font-bold text-foreground mb-1">{event.title}</h3>
                <div className="flex items-center gap-1 text-sm text-success"><Users className="w-4 h-4" /> {event.result}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CampagnesPage;
