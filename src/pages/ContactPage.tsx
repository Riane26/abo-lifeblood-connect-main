import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageCircle, Facebook, Instagram, Send } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import contactHero from "@/assets/contact-hero.jpg";

const ContactPage = () => {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("contacts").insert([
      {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
    ]);

    if (error) {
      console.error("Erreur :", error);
      alert("Une erreur est survenue.");
    } else {
      setSent(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }

    setLoading(false);
  };

  return (
    <Layout>
      {/* HERO */}
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={contactHero}
            alt="Service client ABO prêt à vous aider"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
        </div>

        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
            <span className="text-primary">Contactez</span>-nous
          </h1>
          <p className="text-xl text-background/80 leading-relaxed">
            Une question ou suggestion ? Nous sommes à l'écoute.
          </p>
        </div>
      </section>

      {/* CONTENU */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">

            {/* FORMULAIRE */}
            <div>
              {sent ? (
                <div className="bg-success/10 border border-success/30 rounded-2xl p-8 text-center">
                  <Send className="w-12 h-12 text-success mx-auto mb-4" />
                  <h3 className="font-display text-xl font-bold mb-2">
                    Message envoyé !
                  </h3>
                  <p>Nous reviendrons vers vous rapidement.</p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <h2 className="font-display text-2xl font-bold mb-4">
                    Formulaire de contact
                  </h2>

                  <div>
                    <label className="block text-sm font-medium mb-1">Nom</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-lg border px-4 py-3 text-sm focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-lg border px-4 py-3 text-sm focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Objet *
                    </label>
                    <input
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full rounded-lg border px-4 py-3 text-sm focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full rounded-lg border px-4 py-3 text-sm focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3"
                  >
                    {loading ? (
                      "Envoi..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Envoyer mon message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* INFOS CONTACT */}
            <div className="space-y-8">
              <h2 className="font-display text-2xl font-bold">
                Informations de contact
              </h2>

              <a
                href="mailto:abocommunit@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary"
              >
                <Mail className="w-5 h-5 text-primary" />
                <span>abocommunit@gmail.com</span>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary">
                <Phone className="w-5 h-5 text-primary" />
                <span>Lun - Ven : 8h - 18h</span>
              </div>

              {/* RÉSEAUX SOCIAUX */}
              <div>
                <h3 className="font-display text-lg font-bold text-foreground mb-4">
                  Réseaux sociaux
                </h3>

                <div className="space-y-3">
                  <a
                    href="https://www.facebook.com/profile.php?id=61574991437086"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors"
                  >
                    <Facebook className="w-5 h-5 text-info" />
                    <span className="text-foreground font-medium">
                      Facebook
                    </span>
                  </a>

                  <a
                    href="#"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors"
                  >
                    <Instagram className="w-5 h-5 text-accent" />
                    <span className="text-foreground font-medium">
                      Instagram
                    </span>
                  </a>

                  <a
                    href="https://whatsapp.com/channel/0029VbB9EoZ4SpkLwmQBaF3O"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-success" />
                    <span className="text-foreground font-medium">
                      WhatsApp
                    </span>
                  </a>

                  <a
                    href="https://tiktok.com/@world_donor_community"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors"
                  >
                    <span className="text-lg">🎵</span>
                    <span className="text-foreground font-medium">
                      TikTok
                    </span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;