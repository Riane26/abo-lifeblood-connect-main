import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, DollarSign, Users, AlertTriangle, Mail, TrendingUp } from "lucide-react";

interface Stats {
  appointments: number;
  donations: number;
  donationsAmount: number;
  ambassadors: number;
  alerts: number;
  contacts: number;
}

const DashboardOverview = () => {
  const [stats, setStats] = useState<Stats>({ appointments: 0, donations: 0, donationsAmount: 0, ambassadors: 0, alerts: 0, contacts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const [appts, dons, ambas, alrts, msgs] = await Promise.all([
        supabase.from("appointments").select("id", { count: "exact", head: true }),
        supabase.from("donations").select("amount"),
        supabase.from("ambassadors").select("id", { count: "exact", head: true }),
        supabase.from("alerts").select("id", { count: "exact", head: true }),
        supabase.from("contacts").select("id", { count: "exact", head: true }),
      ]);

      const totalAmount = (dons.data || []).reduce((sum: number, d: any) => sum + Number(d.amount || 0), 0);

      setStats({
        appointments: appts.count || 0,
        donations: dons.data?.length || 0,
        donationsAmount: totalAmount,
        ambassadors: ambas.count || 0,
        alerts: alrts.count || 0,
        contacts: msgs.count || 0,
      });
      setLoading(false);
    };
    fetchStats();
  }, []);

  const cards = [
    { title: "Rendez-vous", value: stats.appointments, icon: Calendar, color: "text-blue-500" },
    { title: "Dons reçus", value: stats.donations, icon: DollarSign, color: "text-green-500" },
    { title: "Montant total", value: `${stats.donationsAmount.toLocaleString()} XOF`, icon: TrendingUp, color: "text-emerald-500" },
    { title: "Ambassadeurs", value: stats.ambassadors, icon: Users, color: "text-purple-500" },
    { title: "Alertes actives", value: stats.alerts, icon: AlertTriangle, color: "text-orange-500" },
    { title: "Messages", value: stats.contacts, icon: Mail, color: "text-primary" },
  ];

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold">Vue d'ensemble</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <Card key={card.title} className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-display">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DashboardOverview;
