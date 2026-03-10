import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Le don de sang est-il douloureux ?",
    a: "Non, le don de sang est quasiment indolore. Vous ressentirez une petite piqûre lors de l'insertion de l'aiguille, comparable à une prise de sang classique. Le prélèvement lui-même ne cause aucune douleur.",
  },
  {
    q: "Combien de temps faut-il attendre entre deux dons ?",
    a: "Les hommes peuvent donner tous les 2 mois (8 semaines) et jusqu'à 6 fois par an. Les femmes peuvent donner tous les 3 mois (12 semaines) et jusqu'à 4 fois par an. Ces délais permettent à l'organisme de reconstituer ses réserves.",
  },
  {
    q: "Est-ce que je peux attraper une maladie en donnant mon sang ?",
    a: "Absolument pas. Le matériel utilisé est stérile et à usage unique. Il est impossible de contracter une maladie en donnant son sang. C'est un acte 100% sûr.",
  },
  {
    q: "Que se passe-t-il après le don ?",
    a: "Après le prélèvement, vous vous reposez 10-15 minutes avec une collation. Votre sang est ensuite analysé (groupe sanguin, dépistage de maladies), puis séparé en composants (globules rouges, plasma, plaquettes) qui seront distribués aux hôpitaux selon les besoins.",
  },
  {
    q: "Puis-je donner mon sang si je prends des médicaments ?",
    a: "Cela dépend du médicament. Les traitements courants comme le paracétamol ou les contraceptifs ne sont pas un obstacle. En revanche, certains traitements (antibiotiques, anticoagulants) nécessitent un délai d'attente. Le médecin évaluera votre cas lors de l'entretien pré-don.",
  },
  {
    q: "Quels sont les groupes sanguins les plus recherchés ?",
    a: "Tous les groupes sanguins sont nécessaires, mais le O négatif est particulièrement recherché car il est compatible avec tous les receveurs (donneur universel). Le O positif est le groupe le plus courant en Afrique. Le sang AB négatif est le plus rare.",
  },
  {
    q: "Que dois-je faire avant et après un don ?",
    a: "Avant : bien manger et bien s'hydrater dans les heures précédant le don. Éviter l'alcool 24h avant. Après : boire beaucoup d'eau, éviter les efforts physiques intenses pendant 24h, et bien manger pour aider votre corps à récupérer.",
  },
  {
    q: "En quoi ABO est différent des autres initiatives ?",
    a: "ABO est une plateforme technologique panafricaine qui connecte les donneurs aux hôpitaux en temps réel via une application mobile. Nous allions sensibilisation communautaire, technologie et réseau d'ambassadeurs pour créer un écosystème durable du don de sang en Afrique.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Questions fréquentes
          </h2>
          <p className="text-muted-foreground">
            Tout ce que vous devez savoir sur le don de sang et ABO.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card rounded-xl px-6 border border-border shadow-soft"
            >
              <AccordionTrigger className="font-display font-bold text-foreground text-left hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
