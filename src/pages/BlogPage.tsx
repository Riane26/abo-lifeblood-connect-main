import Layout from "@/components/Layout";
import { BookOpen, ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import blogHero from "@/assets/blog-hero.jpg";

const articles = [
  {
    title: "Pourquoi le don de sang est vital en Afrique",
    category: "Éducation",
    date: "10 Février 2026",
    excerpt: "Chaque jour, des milliers de patients en Afrique ont besoin de transfusions sanguines urgentes. Découvrez pourquoi votre geste peut tout changer.",
  },
  {
    title: "Success Story : Comment Fatou a sauvé une vie grâce à ABO",
    category: "Témoignage",
    date: "28 Janvier 2026",
    excerpt: "Fatou, 24 ans, a reçu une alerte ABO et s'est rendue à l'hôpital en 30 minutes. Son don a permis de sauver un enfant de 5 ans.",
  },
  {
    title: "L'importance de connaître son groupe sanguin",
    category: "Santé",
    date: "15 Janvier 2026",
    excerpt: "Connaître son groupe sanguin, c'est se préparer à l'urgence. Découvrez les différents groupes et leur compatibilité.",
  },
  {
    title: "ABO lance sa première campagne au Niger",
    category: "Événement",
    date: "5 Janvier 2026",
    excerpt: "Notre toute première campagne de don de sang a mobilisé 150 donneurs à Niamey. Retour sur un événement fondateur.",
  },
  {
    title: "La technologie au service de la solidarité",
    category: "Innovation",
    date: "20 Décembre 2025",
    excerpt: "Comment les applications mobiles révolutionnent la coordination du don de sang en Afrique.",
  },
  {
    title: "Interview : Dr. Ousmane parle d'ABO",
    category: "Interview",
    date: "10 Décembre 2025",
    excerpt: "Le Dr. Ousmane, médecin à l'Hôpital National, partage son expérience avec la plateforme ABO.",
  },
];

const BlogPage = () => {
  return (
    <Layout>
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={blogHero} alt="Rédaction d'articles sur le don de sang en Afrique" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
            Blog & <span className="text-primary">Actualités</span>
          </h1>
          <p className="text-xl text-background/80">
            Articles éducatifs, témoignages, interviews et success stories autour du don de sang.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.title} className="bg-card border border-border rounded-2xl overflow-hidden shadow-soft hover:shadow-blood transition-shadow group">
                <div className="bg-gradient-hero h-40 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-primary-foreground/50" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">{article.category}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{article.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{article.excerpt}</p>
                  <span className="text-sm font-semibold text-primary flex items-center gap-1 cursor-pointer hover:gap-2 transition-all">
                    Lire la suite <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPage;
