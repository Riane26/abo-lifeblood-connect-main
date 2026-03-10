import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Users, CheckCircle, Globe, ArrowRight, Send } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "Qui peut devenir ambassadeur ?", a: "Toute personne passionnée par la cause du don de sang, âgée de 18 ans ou plus, peut devenir ambassadeur ABO." },
  { q: "Quelles sont les responsabilités ?", a: "Sensibiliser dans votre entourage, organiser ou relayer des campagnes, recruter de nouveaux donneurs et être le visage d'ABO dans votre communauté." },
  { q: "Y a-t-il une formation ?", a: "Oui, chaque ambassadeur reçoit un kit de formation en ligne avec tout le nécessaire pour bien démarrer." },
  { q: "Est-ce bénévole ?", a: "Oui, c'est un engagement bénévole. Mais les ambassadeurs reçoivent des badges, certificats et une visibilité sur nos plateformes." },
];

const AmbassadeurPage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Users className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Devenir Ambassadeur ABO
          </h1>
          <p className="text-xl opacity-80 leading-relaxed max-w-2xl mx-auto">
            Rejoignez notre communauté d'ambassadeurs et devenez le visage du don de sang dans votre région. Chaque ambassadeur est un héros.
          </p>
        </div>
      </section>

      {/* Témoignages d'ambassadeurs */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8 text-center">Ils sont déjà ambassadeurs</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {[
              { name: "Ibrahim M.", country: "Niger", quote: "Être ambassadeur ABO m'a donné un sens profond à mon engagement communautaire." },
              { name: "Aïssatou B.", country: "Sénégal", quote: "Chaque campagne que j'organise me rappelle pourquoi le don de sang est vital." },
            ].map((t) => (
              <div key={t.name} className="bg-card border border-border rounded-2xl p-6 shadow-soft">
                <p className="text-muted-foreground italic mb-4">"{t.quote}"</p>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-foreground">{t.name}</span>
                  <span className="text-sm text-primary flex items-center gap-1"><Globe className="w-3 h-3" /> {t.country}</span>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <h2 className="font-display text-3xl font-bold text-foreground mb-8 text-center">Questions fréquentes</h2>
          <div className="space-y-4 mb-16">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-secondary rounded-xl p-6">
                <h3 className="font-display font-bold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8 text-center">Rejoindre le mouvement</h2>
          {submitted ? (
            <div className="bg-success/10 border border-success/30 rounded-2xl p-8 text-center">
              <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-foreground mb-2">Candidature envoyée !</h3>
              <p className="text-muted-foreground">Bienvenue dans la famille ABO. Nous reviendrons vers vous rapidement.</p>
            </div>
          ) : (
            <form className="bg-card rounded-2xl p-8 shadow-soft space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Nom *</label>
                  <input required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Prénom *</label>
                  <input required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email *</label>
                <input type="email" required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Pays / Ville *</label>
                <input required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Pourquoi souhaitez-vous devenir ambassadeur ?</label>
                <textarea rows={4} className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-3">
                <Send className="w-4 h-4 mr-2" /> Envoyer ma candidature
              </Button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default AmbassadeurPage;
