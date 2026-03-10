import { ClipboardCheck, Stethoscope, Droplet, Coffee, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import medicalTeam from "@/assets/medical-team.jpg";

const steps = [
  {
    icon: ClipboardCheck,
    title: "1. Inscription",
    desc: "Remplissez un questionnaire de santé et présentez une pièce d'identité. Ce questionnaire permet de vérifier votre éligibilité.",
    duration: "5 min",
  },
  {
    icon: Stethoscope,
    title: "2. Entretien médical",
    desc: "Un médecin vous pose quelques questions confidentielles sur votre état de santé et vérifie votre tension artérielle et votre taux d'hémoglobine.",
    duration: "5-10 min",
  },
  {
    icon: Droplet,
    title: "3. Le prélèvement",
    desc: "Le prélèvement de 450 ml de sang est effectué par un professionnel qualifié. C'est indolore et sans danger pour votre santé.",
    duration: "8-10 min",
  },
  {
    icon: Coffee,
    title: "4. Repos & collation",
    desc: "Après le don, restez quelques minutes pour vous reposer. Une collation et une boisson vous sont offertes pour vous remettre en forme.",
    duration: "10-15 min",
  },
];

const DonationProcessSection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Comment se passe un don de sang ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Le processus est simple, sûr et rapide. En moins de 45 minutes, vous pouvez sauver jusqu'à 3 vies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.title} className="bg-card rounded-2xl p-6 shadow-soft flex gap-5 group hover:shadow-blood transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                  <step.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg font-bold text-foreground">{step.title}</h3>
                    <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">{step.duration}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <Link to="/rendez-vous">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  Prendre rendez-vous maintenant
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-blood">
            <img
              src={medicalTeam}
              alt="Équipe médicale africaine préparant des poches de sang"
              className="w-full h-full object-cover min-h-[500px]"
            />
            <div className="absolute top-6 left-6 bg-card/90 backdrop-blur-sm rounded-xl p-4 shadow-soft">
              <div className="font-display text-3xl font-bold text-primary">45 min</div>
              <div className="text-sm text-muted-foreground">Durée totale moyenne</div>
            </div>
            <div className="absolute bottom-6 right-6 bg-card/90 backdrop-blur-sm rounded-xl p-4 shadow-soft">
              <div className="font-display text-3xl font-bold text-primary">3 vies</div>
              <div className="text-sm text-muted-foreground">Sauvées par don</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationProcessSection;
