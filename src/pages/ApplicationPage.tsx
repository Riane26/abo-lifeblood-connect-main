import Layout from "@/components/Layout";
import { Smartphone, Bell, Map, Trophy, BarChart3, Shield, Droplet } from "lucide-react";
import { Button } from "@/components/ui/button";
import appMockup from "@/assets/app-mockup.jpg";

const features = [
  { icon: BarChart3, title: "Tableau de bord", desc: "Suivez vos dons, votre impact et vos statistiques personnelles en un coup d'œil." },
  { icon: Bell, title: "Alertes urgentes", desc: "Recevez des notifications push instantanées quand un hôpital proche a besoin de votre groupe sanguin." },
  { icon: Map, title: "Carte des centres", desc: "Trouvez le centre de don le plus proche grâce à la géolocalisation intégrée." },
  { icon: Trophy, title: "Récompenses", desc: "Gagnez des badges, certificats numériques et reconnaissances pour chaque don effectué." },
  { icon: Shield, title: "Profils vérifiés", desc: "Créez votre profil donneur avec groupe sanguin vérifié pour plus de fiabilité." },
  { icon: Droplet, title: "Suivi des dons", desc: "Historique complet de vos dons et rappels pour les prochaines dates possibles." },
];

const ApplicationPage = () => {
  return (
    <Layout>
      <section className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full text-sm font-medium text-primary mb-6">
            <Smartphone className="w-4 h-4" /> Application mobile
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            L'Application <span className="text-primary">ABO</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-10">
            Présentation des fonctionnalités clés de l'application qui connecte donneurs et hôpitaux en temps réel.
          </p>
          <div className="max-w-sm mx-auto">
            <img src={appMockup} alt="Application ABO" className="rounded-2xl shadow-blood" />
          </div>
          <div className="mt-6 inline-flex items-center gap-2 bg-warning/20 text-warning-foreground px-4 py-2 rounded-full text-sm font-medium">
            🚧 Statut : Phase prototype / bêta test
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Fonctionnalités clés</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-card border border-border rounded-2xl p-8 shadow-soft hover:shadow-blood transition-shadow group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <f.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-hero text-primary-foreground text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="font-display text-3xl font-bold mb-4">Bientôt disponible</h2>
          <p className="opacity-80 mb-8">L'application ABO est en cours de développement. Inscrivez-vous pour être notifié dès son lancement.</p>
          <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Votre email" className="flex-1 rounded-lg px-4 py-3 text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary" />
            <Button className="bg-background text-primary hover:bg-background/90 font-semibold">Notifier</Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default ApplicationPage;
