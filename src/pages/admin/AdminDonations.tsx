import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const AdminDonations = () => {
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("donations").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setDonations(data || []);
      setLoading(false);
    });
  }, []);

  const total = donations.reduce((s, d) => s + Number(d.amount || 0), 0);

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Dons financiers ({donations.length})</h2>
        <div className="text-lg font-semibold text-primary">{total.toLocaleString()} XOF</div>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Donateur</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Méthode</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {donations.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-medium">{d.donor_name || "Anonyme"}</TableCell>
                  <TableCell>{d.donor_email || "—"}</TableCell>
                  <TableCell className="font-semibold">{Number(d.amount).toLocaleString()} {d.currency}</TableCell>
                  <TableCell>{d.payment_method || "—"}</TableCell>
                  <TableCell>{d.donation_type}</TableCell>
                  <TableCell><Badge variant={d.status === "completed" ? "default" : "secondary"}>{d.status}</Badge></TableCell>
                  <TableCell>{new Date(d.created_at).toLocaleDateString("fr-FR")}</TableCell>
                </TableRow>
              ))}
              {!donations.length && (
                <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">Aucun don</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDonations;
