import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { TestTube, AlertTriangle, CheckCircle, MapPin, Calendar } from "lucide-react";
import { useState } from "react";
import electrophoreseHero from "@/assets/electrophorese-hero.jpg";

const types = [
  { code: "AA", label: "Hémoglobine AA", desc: "Normal — Vous pouvez donner votre sang sans restriction liée à l'hémoglobine.", color: "text-success" },
  { code: "AS", label: "Hémoglobine AS", desc: "Porteur du trait drépanocytaire — Don possible sous conditions médicales.", color: "text-warning-foreground" },
  { code: "SS", label: "Hémoglobine SS", desc: "Drépanocytose — Le don de sang n'est généralement pas recommandé.", color: "text-primary" },
  { code: "SC", label: "Hémoglobine SC", desc: "Forme mixte — Consultation médicale nécessaire avant tout don.", color: "text-info" },
];

const ElectrophoresePage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={electrophoreseHero} alt="Technicien de laboratoire réalisant un test d'électrophorèse" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-info/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-background mb-6">
            <TestTube className="w-4 h-4" /> Examen médical
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
            L'Électrophorèse de l'hémoglobine
          </h1>
          <p className="text-xl text-background/80 leading-relaxed">
            Comprendre votre type d'hémoglobine est essentiel avant de donner votre sang.
          </p>
        </div>
      </section>

      {/* C'est quoi ? */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">C'est quoi l'électrophorèse ?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            L'électrophorèse de l'hémoglobine est un examen sanguin qui permet de déterminer le type d'hémoglobine que vous portez. C'est un test simple, rapide et indolore qui identifie votre profil hémoglobinique (AA, AS, SS, SC, etc.).
          </p>
          <div className="bg-info/5 border border-info/20 rounded-2xl p-6 mb-8">
            <h3 className="font-display text-lg font-bold text-foreground mb-2 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-info" />
              Pourquoi c'est important avant de donner son sang ?
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Connaître votre statut hémoglobinique permet de garantir la sécurité du don, tant pour le donneur que pour le receveur. Les personnes porteuses de certaines hémoglobinopathies (comme la drépanocytose SS) ne peuvent pas donner leur sang. Ignorer son statut peut avoir des conséquences graves.
            </p>
          </div>

          <h3 className="font-display text-2xl font-bold text-foreground mb-6">Types de résultats</h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {types.map((t) => (
              <div key={t.code} className="bg-card border border-border rounded-xl p-6 shadow-soft">
                <div className={`font-display text-2xl font-bold ${t.color} mb-1`}>{t.code}</div>
                <div className="font-semibold text-foreground text-sm mb-2">{t.label}</div>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold text-foreground mb-2">⚠️ Risques liés à l'ignorance de son statut</h3>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-primary shrink-0 mt-0.5" /> Transmission de maladies génétiques à la descendance</li>
              <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-primary shrink-0 mt-0.5" /> Complications lors d'un don de sang non compatible</li>
              <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-primary shrink-0 mt-0.5" /> Absence de suivi médical adapté en cas de drépanocytose</li>
            </ul>
          </div>
        </div>
      </section>

      {/* RDV Electrophorèse */}
      <section className="py-20 bg-secondary" id="rdv-electrophorese">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-8 text-center">
            <Calendar className="w-8 h-8 text-info inline mr-2" />
            Prendre rendez-vous pour l'électrophorèse
          </h2>
          {submitted ? (
            <div className="bg-success/10 border border-success/30 rounded-2xl p-8 text-center">
              <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-foreground mb-2">Rendez-vous enregistré !</h3>
              <p className="text-muted-foreground">Vous recevrez un rappel avant votre rendez-vous.</p>
            </div>
          ) : (
            <form className="bg-card rounded-2xl p-8 shadow-soft space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Nom</label>
                  <input required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Prénom</label>
                  <input required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Âge</label>
                  <input type="number" required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Ville</label>
                  <input required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Contact (WhatsApp / email)</label>
                <input required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Centre choisi</label>
                <select required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info">
                  <option value="">Sélectionner un centre</option>
                  <option>Centre National de Transfusion Sanguine — Niamey</option>
                  <option>Hôpital National — Niamey</option>
                  <option>Centre de Santé — Dakar</option>
                  <option>Clinique Pasteur — Abidjan</option>
                </select>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Date souhaitée</label>
                  <input type="date" required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Créneau horaire</label>
                  <select required className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-info">
                    <option value="">Choisir</option>
                    <option>08h00 - 10h00</option>
                    <option>10h00 - 12h00</option>
                    <option>14h00 - 16h00</option>
                    <option>16h00 - 18h00</option>
                  </select>
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input type="checkbox" className="accent-info" /> Recevoir un rappel avant le rendez-vous
              </label>
              <Button type="submit" className="w-full bg-info text-info-foreground hover:bg-info/90 font-semibold py-3">
                <MapPin className="w-4 h-4 mr-2" /> Confirmer mon rendez-vous
              </Button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ElectrophoresePage;
