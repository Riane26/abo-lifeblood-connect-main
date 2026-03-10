import { Droplet, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import campaignEvent from "@/assets/campaign-event.jpg";

const bloodTypes = [
  { type: "O−", canGiveTo: "Tous", canReceiveFrom: "O−", label: "Donneur universel", highlight: true },
  { type: "O+", canGiveTo: "O+, A+, B+, AB+", canReceiveFrom: "O−, O+", label: "Le plus courant", highlight: false },
  { type: "A+", canGiveTo: "A+, AB+", canReceiveFrom: "O−, O+, A−, A+", label: "", highlight: false },
  { type: "A−", canGiveTo: "A+, A−, AB+, AB−", canReceiveFrom: "O−, A−", label: "", highlight: false },
  { type: "B+", canGiveTo: "B+, AB+", canReceiveFrom: "O−, O+, B−, B+", label: "", highlight: false },
  { type: "B−", canGiveTo: "B+, B−, AB+, AB−", canReceiveFrom: "O−, B−", label: "", highlight: false },
  { type: "AB+", canGiveTo: "AB+", canReceiveFrom: "Tous", label: "Receveur universel", highlight: true },
  { type: "AB−", canGiveTo: "AB+, AB−", canReceiveFrom: "O−, A−, B−, AB−", label: "", highlight: false },
];

const facts = [
  { number: "1", text: "don de sang peut sauver jusqu'à 3 personnes" },
  { number: "42", text: "jours de conservation pour les globules rouges" },
  { number: "5", text: "litres de sang en moyenne dans le corps humain" },
  { number: "10%", text: "seulement de la population africaine donne son sang" },
];

const BloodInfoSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Facts row */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Tout savoir sur le <span className="text-primary">don de sang</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            Le sang ne peut pas être fabriqué artificiellement. Seul le don de sang permet de soigner les malades et les blessés.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {facts.map((fact) => (
              <div key={fact.text} className="bg-primary/5 rounded-2xl p-6 text-center">
                <div className="font-display text-4xl font-bold text-primary mb-2">{fact.number}</div>
                <p className="text-sm text-muted-foreground">{fact.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Campaign photo */}
        <div className="relative rounded-3xl overflow-hidden shadow-blood mb-16">
          <img
            src={campaignEvent}
            alt="Campagne de don de sang avec des étudiants africains"
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent flex items-center">
            <div className="p-8 md:p-12 max-w-lg">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-background mb-3">
                Rejoignez nos campagnes de don
              </h3>
              <p className="text-background/80 mb-4 text-sm md:text-base">
                Chaque mois, ABO organise des campagnes de collecte dans les universités, entreprises et lieux publics.
              </p>
              <Link to="/campagnes">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  Voir les campagnes
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Blood types table */}
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
            Compatibilité des groupes sanguins
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-4 text-left font-display rounded-tl-xl">Groupe</th>
                  <th className="p-4 text-left font-display">Peut donner à</th>
                  <th className="p-4 text-left font-display">Peut recevoir de</th>
                  <th className="p-4 text-left font-display rounded-tr-xl">Particularité</th>
                </tr>
              </thead>
              <tbody>
                {bloodTypes.map((bt, i) => (
                  <tr
                    key={bt.type}
                    className={`border-b border-border ${bt.highlight ? "bg-primary/5" : i % 2 === 0 ? "bg-card" : "bg-secondary"}`}
                  >
                    <td className="p-4">
                      <span className="inline-flex items-center gap-2 font-display font-bold text-foreground">
                        <Droplet className="w-4 h-4 text-primary" />
                        {bt.type}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{bt.canGiveTo}</td>
                    <td className="p-4 text-sm text-muted-foreground">{bt.canReceiveFrom}</td>
                    <td className="p-4 text-sm">
                      {bt.label && (
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                          {bt.label}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BloodInfoSection;
