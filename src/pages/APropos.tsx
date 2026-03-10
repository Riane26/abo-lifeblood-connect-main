import Layout from "@/components/Layout";
import { Heart, Target, Eye, Users, Globe, Lightbulb, CheckCircle } from "lucide-react";
import aproposHero from "@/assets/apropos-hero.jpg";

const timeline = [
  { period: "6 mois - 1 an", goals: ["5 000 membres dans la communauté", "1 000 donneurs enregistrés", "Partenariats locaux dans chaque pays", "Version bêta de l'application", "Déploiement dans 3+ pays d'Afrique"] },
  { period: "2 ans", goals: ["Plateforme de référence en Afrique", "Présence dans 10+ pays africains", "Réseau solide de donneurs géolocalisés", "Hôpitaux partenaires connectés", "Soutien d'institutions et ONG internationales"] },
];

const APropos = () => {
  return (
    <Layout>
      {/* Hero */}
      {/* Hero */}
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={aproposHero} alt="Équipe ABO travaillant sur le projet" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
            À Propos de <span className="text-primary">ABO</span>
          </h1>
          <p className="text-xl text-background/80 leading-relaxed">
            ABO est un projet technologique et solidaire panafricain qui vise à sauver des vies à travers le don de sang et la sensibilisation.
          </p>
        </div>
      </section>

      {/* Le constat */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-start gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">Le constat</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Chaque jour, des hôpitaux font face à un manque cruel de donneurs de sang disponibles à temps. Ce manque de coordination et de rapidité peut coûter des vies. Avec ABO, nous avons décidé de changer ça.
              </p>
              <p className="text-foreground font-semibold italic border-l-4 border-primary pl-4">
                « ABO, c'est une application mobile qui met directement en relation les hôpitaux et les donneurs. En quelques secondes, un besoin peut être communiqué, et les donneurs proches sont alertés immédiatement. »
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision / Mission / Valeurs */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Notre Mission", desc: "Connecter les donneurs aux hôpitaux en temps réel pour sauver des vies. Créer une communauté de héros du quotidien à travers toute l'Afrique." },
              { icon: Eye, title: "Notre Vision", desc: "Chaque seconde compte, chaque goutte de sang peut sauver une vie. Bâtir cette chaîne humaine solidaire, capable de faire la différence à chaque instant." },
              { icon: Heart, title: "Nos Valeurs", desc: "Solidarité, innovation, engagement communautaire. La rapidité dans l'urgence, la fiabilité grâce à des profils vérifiés, et l'impact social." },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-2xl p-8 shadow-soft">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fonctionnalités clés */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Les fonctionnalités clés</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Nous avons pensé à tout : création d'un profil donneur avec groupe sanguin, géolocalisation, notifications push d'urgence, suivi des dons et reconnaissance pour chaque action solidaire. Une solution simple, rapide, humaine.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              "Profil donneur avec groupe sanguin",
              "Géolocalisation des centres",
              "Notifications push d'urgence",
              "Suivi des dons",
              "Système de récompenses",
              "Alertes en temps réel",
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3 p-4 rounded-xl bg-secondary">
                <CheckCircle className="w-5 h-5 text-success shrink-0" />
                <span className="text-foreground font-medium">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi ABO */}
      <section className="py-20 bg-gradient-info text-info-foreground">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Lightbulb className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Pourquoi ABO ?</h2>
          <p className="text-lg leading-relaxed opacity-90 mb-4">
            Parce que chaque minute compte. ABO, c'est la rapidité dans l'urgence, la fiabilité grâce à des profils vérifiés, et surtout l'impact social : créer une communauté de héros du quotidien.
          </p>
          <p className="text-lg leading-relaxed opacity-90">
            C'est le symbole d'une jeunesse qui ne veut plus rester spectatrice, mais qui agit avec les outils de son époque.
          </p>
        </div>
      </section>

      {/* Marché */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-6 text-center">Notre marché</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto leading-relaxed">
            Nous nous adressons aux hôpitaux, aux cliniques privées, mais surtout à des milliers de donneurs volontaires qui n'attendent qu'un signal pour passer à l'action.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, label: "Jeunes 18-35 ans" },
              { icon: Heart, label: "Donneurs potentiels" },
              { icon: Globe, label: "ONG & structures de santé" },
              { icon: Target, label: "Ambassadeurs & bénévoles" },
            ].map((item) => (
              <div key={item.label} className="text-center p-6 rounded-2xl border border-border hover:border-primary/30 transition-colors">
                <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modèle économique */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-6 text-center">Modèle économique</h2>
          <div className="bg-card rounded-2xl p-8 shadow-soft">
            <p className="text-muted-foreground leading-relaxed mb-4">
              ABO est <strong className="text-foreground">gratuit pour les donneurs</strong> et accessible pour les hôpitaux publics. Pour les cliniques privées, une version premium avec des services avancés est proposée, et nous souhaitons collaborer avec des ONG pour aller encore plus loin.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline / Objectifs */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Nos objectifs</h2>
          <div className="space-y-8">
            {timeline.map((phase) => (
              <div key={phase.period} className="bg-card border border-border rounded-2xl p-8 shadow-soft">
                <h3 className="font-display text-xl font-bold text-primary mb-4">{phase.period}</h3>
                <ul className="space-y-2">
                  {phase.goals.map((goal) => (
                    <li key={goal} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-success shrink-0" />
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing quote */}
      <section className="py-20 bg-gradient-hero text-primary-foreground text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="font-display text-2xl md:text-3xl font-bold leading-relaxed">
            « On dit souvent qu'il faut être un héros pour sauver une vie… Mais parfois, il suffit juste de répondre à un appel. Avec ABO, chaque don compte, chaque geste a un impact. Ensemble, créons une chaîne humaine où donner, c'est offrir une seconde chance. »
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default APropos;
