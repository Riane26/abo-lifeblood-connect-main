import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Calendar, CheckCircle, Heart, Clock } from "lucide-react";
import { useState } from "react";
import rendezVousHero from "@/assets/rendez-vous-hero.jpg";
import { supabase } from "@/integrations/supabase/client";

const RendezVousPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [donorType, setDonorType] = useState<"nouveau" | "ancien" | "">("");

  return (
    <Layout>
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={rendezVousHero}
            alt="Donneur de sang dans une clinique moderne"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-background mb-6">
            <Calendar className="w-4 h-4" /> Prise de rendez-vous
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
            Je donne mon <span className="text-primary">sang</span>
          </h1>
          <p className="text-xl text-background/80">
            Prenez rendez-vous en quelques clics pour donner votre sang et sauver des vies.
          </p>
        </div>
      </section>

      {/* Infos */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Heart, title: "Sauvez 3 vies", desc: "Un seul don peut sauver jusqu'à 3 personnes." },
              { icon: Clock, title: "30 minutes", desc: "Le prélèvement ne dure que 10 à 15 minutes." },
              { icon: CheckCircle, title: "Sans danger", desc: "Le don est sûr et le matériel est à usage unique." },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl bg-secondary">
                <item.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-display font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-2xl">
          {submitted ? (
            <div className="bg-success/10 border border-success/30 rounded-2xl p-8 text-center">
              <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                Rendez-vous confirmé !
              </h3>
              <p className="text-muted-foreground">
                Vous recevrez une confirmation par mail ou WhatsApp.
              </p>
            </div>
          ) : (
            <form
              className="bg-card rounded-2xl p-8 shadow-soft space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;

                const nom = (form.elements.namedItem("nom") as HTMLInputElement).value;
                const prenom = (form.elements.namedItem("prenom") as HTMLInputElement).value;
                const bloodGroup =
                  donorType === "ancien"
                    ? (form.elements.namedItem("bloodGroup") as HTMLSelectElement).value
                    : null;
                const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
                const location = (form.elements.namedItem("location") as HTMLInputElement).value;
                const center = (form.elements.namedItem("center") as HTMLSelectElement).value;
                const preferred_date = (form.elements.namedItem("preferred_date") as HTMLInputElement).value;
                const preferred_time = (form.elements.namedItem("preferred_time") as HTMLInputElement).value;

                if (!email && !phone) {
                  alert("Merci de renseigner votre email ou numéro WhatsApp pour confirmation");
                  return;
                }

                const { error } = await supabase.from("appointments").insert([
                  {
                    full_name: `${nom} ${prenom}`,
                    blood_group: bloodGroup,
                    donor_type: donorType || "nouveau",
                    location,
                    center,
                    preferred_date,
                    preferred_time,
                    email,
                    phone,
                  },
                ]);

                if (error) {
                  console.error(error);
                  alert("Erreur Supabase : " + error.message);
                } else {
                  setSubmitted(true);
                }
              }}
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-4 text-center">
                Formulaire de rendez-vous
              </h2>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Vous êtes :</label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setDonorType("nouveau")}
                    className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-colors ${
                      donorType === "nouveau"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    Nouveau donneur
                  </button>
                  <button
                    type="button"
                    onClick={() => setDonorType("ancien")}
                    className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-colors ${
                      donorType === "ancien"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    Ancien donneur
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Nom</label>
                  <input
                    name="nom"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Prénom</label>
                  <input
                    name="prenom"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="exemple@domaine.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Numéro WhatsApp</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="785857517"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {donorType === "ancien" && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Groupe sanguin</label>
                  <select
                    name="bloodGroup"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Sélectionner</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                    <option>O+</option>
                    <option>O-</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Localisation</label>
                <input
                  name="location"
                  required
                  placeholder="Ville, Pays"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Centre de don</label>
                <select
                  name="center"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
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
                  <input
                    name="preferred_date"
                    type="date"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Heure souhaitée</label>
                  <input
                    name="preferred_time"
                    type="time"
                    required
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Confirmation par :</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <input type="radio" name="confirm" value="email" className="accent-primary" /> Email
                  </label>
                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <input type="radio" name="confirm" value="whatsapp" className="accent-primary" /> WhatsApp
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-3"
              >
                <Heart className="w-4 h-4 mr-2" /> Confirmer mon rendez-vous
              </Button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default RendezVousPage;