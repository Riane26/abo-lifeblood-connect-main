import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Heart, CreditCard, Smartphone, QrCode, ArrowRight, Gift } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import donHero from "@/assets/don-hero.jpg";

const DonPage = () => {
  const [donType, setDonType] = useState<"ponctuel" | "recurrent">("ponctuel");
  const [amount, setAmount] = useState("");

  return (
    <Layout>
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={donHero} alt="Générosité et solidarité africaine" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 text-background">
            Faire un don <Heart className="inline w-10 h-10 fill-current" />
          </h1>
          <p className="text-xl text-background/80 leading-relaxed">
            Votre soutien financier nous permet de développer l'application, organiser des campagnes de sensibilisation et sauver plus de vies.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-card rounded-2xl p-8 shadow-soft border border-border">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 text-center">Soutenez ABO</h2>

            {/* Type de don */}
            <div className="flex gap-4 mb-6">
              <button onClick={() => setDonType("ponctuel")} className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-colors ${donType === "ponctuel" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>
                Don ponctuel
              </button>
              <button onClick={() => setDonType("recurrent")} className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-colors ${donType === "recurrent" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>
                Don récurrent
              </button>
            </div>

            {/* Montants */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {["5€", "10€", "25€", "50€", "100€", "Libre"].map((m) => (
                <button key={m} onClick={() => setAmount(m)} className={`py-3 rounded-lg border text-sm font-bold transition-colors ${amount === m ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-primary/30"}`}>
                  {m}
                </button>
              ))}
            </div>
            {amount === "Libre" && (
              <input type="number" placeholder="Montant libre" className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary" />
            )}

            {/* Méthodes */}
            <h3 className="font-display text-lg font-bold text-foreground mb-4">Méthode de paiement</h3>
            <div className="space-y-3 mb-6">
              {[
                { icon: CreditCard, label: "Carte bancaire / PayPal / Stripe" },
                { icon: Smartphone, label: "Mobile Money (MoMo, Orange Money, Free Money)" },
                { icon: QrCode, label: "QR Code de paiement" },
              ].map((m) => (
                <div key={m.label} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/30 transition-colors cursor-pointer">
                  <m.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">{m.label}</span>
                </div>
              ))}
            </div>

            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-3">
              Procéder au paiement <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Contreparties */}
          <div className="mt-12">
            <h3 className="font-display text-xl font-bold text-foreground mb-6 text-center">Contreparties</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Gift, title: "Badge numérique", desc: "Recevez un badge ABO exclusif" },
                { icon: Heart, title: "Certificat", desc: "Certificat numérique de soutien" },
                { icon: Gift, title: "Visibilité", desc: "Votre nom sur notre page partenaires" },
              ].map((c) => (
                <div key={c.title} className="text-center p-4 rounded-xl bg-secondary">
                  <c.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="font-bold text-sm text-foreground">{c.title}</div>
                  <div className="text-xs text-muted-foreground">{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DonPage;
