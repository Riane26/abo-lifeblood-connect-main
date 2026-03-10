import { Check, X, AlertTriangle } from "lucide-react";
import donationScene from "@/assets/donation-scene.jpg";

const eligible = [
  "Avoir entre 18 et 65 ans",
  "Peser au moins 50 kg",
  "Être en bonne santé générale",
  "Ne pas avoir donné son sang dans les 8 dernières semaines (hommes) ou 12 semaines (femmes)",
  "Avoir un taux d'hémoglobine suffisant",
  "Ne pas être enceinte ou avoir accouché il y a moins de 6 mois",
];

const notEligible = [
  "Avoir moins de 18 ans ou plus de 65 ans",
  "Peser moins de 50 kg",
  "Avoir une maladie infectieuse active (VIH, hépatite, paludisme récent…)",
  "Avoir subi une chirurgie majeure récente (moins de 6 mois)",
  "Être sous traitement antibiotique en cours",
  "Avoir consommé de l'alcool dans les 24 dernières heures",
];

const EligibilitySection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-blood">
            <img
              src={donationScene}
              alt="Jeune femme africaine donnant son sang dans une clinique moderne"
              className="w-full h-full object-cover min-h-[400px]"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-8">
              <p className="text-background font-display text-xl font-bold">
                Un geste simple qui sauve jusqu'à 3 vies
              </p>
              <p className="text-background/70 text-sm mt-1">
                Le don de sang dure environ 10 minutes
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              Puis-je donner mon <span className="text-primary">sang ?</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Avant de donner votre sang, vérifiez que vous remplissez les critères d'éligibilité. Ces critères existent pour protéger à la fois le donneur et le receveur.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  Vous pouvez donner si :
                </h3>
                <ul className="space-y-2">
                  {eligible.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  Vous ne pouvez pas donner si :
                </h3>
                <ul className="space-y-2">
                  {notEligible.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <X className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">En cas de doute</strong>, consultez un professionnel de santé ou rendez-vous dans un centre de collecte. Un médecin effectuera un entretien pré-don pour confirmer votre éligibilité.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EligibilitySection;
