import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Heart, Users, MapPin, Clock, ArrowRight, Droplet, Globe, Smartphone, AlertTriangle, Quote } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import appMockup from "@/assets/app-mockup.jpg";
import EligibilitySection from "@/components/home/EligibilitySection";
import DonationProcessSection from "@/components/home/DonationProcessSection";
import BloodInfoSection from "@/components/home/BloodInfoSection";
import FAQSection from "@/components/home/FAQSection";

const stats = [
  { icon: Heart, label: "Vies sauvées", value: "5 000+" },
  { icon: Users, label: "Donneurs enregistrés", value: "1 000+" },
  { icon: Globe, label: "Pays ciblés", value: "10+" },
  { icon: MapPin, label: "Centres partenaires", value: "50+" },
];

const testimonials = [
  {
    name: "Aminata D.",
    role: "Donneuse régulière, Niamey",
    quote: "Grâce à ABO, j'ai pu donner mon sang rapidement quand un hôpital avait un besoin urgent. C'est une fierté immense de savoir que j'ai contribué à sauver une vie.",
  },
  {
    name: "Dr. Ousmane K.",
    role: "Médecin, Hôpital National",
    quote: "ABO a révolutionné notre gestion des urgences transfusionnelles. Nous recevons des donneurs compatibles en un temps record.",
  },
  {
    name: "Fatou S.",
    role: "Ambassadrice ABO, Dakar",
    quote: "Sensibiliser les jeunes au don de sang, c'est leur montrer qu'ils peuvent être des héros du quotidien. ABO rend cela possible.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Communauté ABO unie pour le don de sang" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-2xl animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Droplet className="w-4 h-4 fill-current" />
              Projet panafricain solidaire
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-background leading-tight mb-6">
              Du sang pour sauver <span className="text-gradient-primary">l'Afrique.</span>
            </h1>
            <p className="text-lg md:text-xl text-background/80 mb-8 leading-relaxed max-w-xl">
              ABO connecte les donneurs aux hôpitaux en temps réel. Chaque don compte, chaque geste a un impact. Ensemble, créons une chaîne humaine solidaire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/rendez-vous">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-blood text-base px-8 py-6 font-semibold w-full sm:w-auto">
                  <Heart className="w-5 h-5 mr-2" />
                  Je donne mon sang
                </Button>
              </Link>
              <Link to="/ambassadeur">
                <Button size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10 text-base px-8 py-6 font-semibold w-full sm:w-auto">
                  Je deviens ambassadeur
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Urgent Alert Banner */}
      <section className="bg-primary text-primary-foreground py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
          {[...Array(3)].map((_, i) => (
            <span key={i} className="flex items-center gap-3 text-sm font-medium">
              <AlertTriangle className="w-4 h-4" />
              🚨 Besoin urgent de sang O+ à l'Hôpital National de Niamey — Contactez-nous !
              <span className="mx-4">•</span>
              🩸 Campagne de don gratuite ce samedi à Dakar — Inscrivez-vous !
              <span className="mx-4">•</span>
            </span>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-warm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-2xl bg-card shadow-soft animate-fade-in">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About ABO Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
                ABO, c'est le sang du monde qui circule <span className="text-primary">mieux.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Ce qui rend ABO unique et inspirant, c'est qu'il est né d'un constat simple mais dramatique : chaque jour en Afrique, des vies se perdent non pas faute de moyens médicaux, mais faute de sang disponible. ABO, c'est la réponse technologique à un problème profondément humain.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                C'est une application qui connecte en temps réel donneurs et hôpitaux, mais surtout une communauté de héros ordinaires, qui donnent un peu d'eux-mêmes pour sauver les autres. ABO inspire parce qu'il est porté par des jeunes Africains, convaincus que l'innovation peut sauver des vies, et que la solidarité peut se digitaliser.
              </p>
              <p className="text-foreground font-semibold italic mb-8">
                ABO, ce n'est pas juste une appli. C'est un cri du cœur, une révolution douce, un espoir programmé pour battre à l'unisson avec celui des autres.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/a-propos">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                    En savoir plus
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/application">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 font-semibold">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Découvrir l'app
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-primary/5 rounded-3xl p-8 relative">
                <img src={appMockup} alt="Aperçu de l'application ABO" className="rounded-2xl shadow-blood mx-auto max-w-sm w-full" />
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-blood animate-float">
                  <Droplet className="w-8 h-8 text-primary-foreground fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">Nos 3 piliers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">ABO repose sur trois fondations essentielles pour transformer le don de sang en Afrique et dans le monde.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Sensibiliser", desc: "Massivement via les jeunes, les campus, les ambassadeurs. Créer une culture du don de sang à travers tout le continent." },
              { icon: MapPin, title: "Connecter", desc: "Les donneurs aux hôpitaux en besoin à travers une application mobile innovante. En quelques secondes, un besoin est communiqué." },
              { icon: Globe, title: "Fédérer", desc: "Créer une communauté engagée sur tout le continent et dans le monde. Le sang du monde qui circule mieux, ensemble." },
            ].map((pillar) => (
              <div key={pillar.title} className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-blood transition-shadow duration-300 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <pillar.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-3">{pillar.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <EligibilitySection />

      {/* Donation Process */}
      <DonationProcessSection />

      {/* Blood Info & Types */}
      <BloodInfoSection />

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">Ils témoignent</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Des donneurs, des médecins, des ambassadeurs partagent leur expérience avec ABO.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-card border border-border rounded-2xl p-8 relative shadow-soft">
                <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
                <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div>
                  <div className="font-display font-bold text-foreground">{t.name}</div>
                  <div className="text-sm text-primary">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Chaque seconde compte, chaque goutte de sang peut sauver une vie.
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-10 text-lg">
            On dit souvent qu'il faut être un héros pour sauver une vie… Mais parfois, il suffit juste de répondre à un appel. Avec ABO, chaque don compte, chaque geste a un impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/rendez-vous">
              <Button size="lg" className="bg-background text-primary hover:bg-background/90 text-base px-8 py-6 font-bold shadow-soft">
                <Clock className="w-5 h-5 mr-2" />
                Prendre rendez-vous
              </Button>
            </Link>
            <Link to="/don">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8 py-6 font-semibold">
                Faire un don financier
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 text-center max-w-xl">
          <h3 className="font-display text-2xl font-bold text-foreground mb-3">Restez informé</h3>
          <p className="text-muted-foreground mb-6">Recevez les dernières nouvelles d'ABO, les campagnes à venir et les appels urgents.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6">
              S'inscrire
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
