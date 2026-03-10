import Layout from "@/components/Layout";
import { AlertTriangle, Phone, MessageCircle, Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const urgences = [
  { type: "O+", hospital: "Hôpital National de Niamey", city: "Niamey, Niger", contact: "+227 XX XX XX XX", urgency: "Critique" },
  { type: "A-", hospital: "CHU de Dakar", city: "Dakar, Sénégal", contact: "+221 XX XX XX XX", urgency: "Urgent" },
  { type: "B+", hospital: "Clinique Pasteur", city: "Abidjan, Côte d'Ivoire", contact: "+225 XX XX XX XX", urgency: "Modéré" },
];

const AlertesPage = () => {
  return (
    <Layout>
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <AlertTriangle className="w-16 h-16 mx-auto mb-6 animate-pulse-slow" />
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">Alertes Urgentes</h1>
          <p className="text-xl opacity-80">
            Besoins de sang en temps réel. Votre don peut sauver une vie aujourd'hui.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-6">
            {urgences.map((u) => (
              <div key={u.hospital} className="bg-card border border-border rounded-2xl p-8 shadow-soft hover:shadow-blood transition-shadow">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${u.urgency === "Critique" ? "bg-primary/10 text-primary" : u.urgency === "Urgent" ? "bg-warning/20 text-warning-foreground" : "bg-info/10 text-info"}`}>
                    {u.urgency}
                  </span>
                  <span className="text-2xl font-display font-bold text-primary">Sang {u.type}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-1">{u.hospital}</h3>
                <p className="text-muted-foreground flex items-center gap-1 mb-4"><MapPin className="w-4 h-4" /> {u.city}</p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/rendez-vous">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                      <Heart className="w-4 h-4 mr-2" /> Je peux donner
                    </Button>
                  </Link>
                  <Button variant="outline" className="border-border text-foreground">
                    <Phone className="w-4 h-4 mr-2" /> Appeler
                  </Button>
                  <Button variant="outline" className="border-border text-foreground">
                    <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AlertesPage;
