import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminAlerts = () => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ blood_type: "", hospital: "", city: "", contact: "", urgency_level: "high" });
  const { toast } = useToast();

  const fetchData = async () => {
    const { data } = await supabase.from("alerts").select("*").order("created_at", { ascending: false });
    setAlerts(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const createAlert = async () => {
    const { error } = await supabase.from("alerts").insert(form);
    if (error) {
      toast({ title: "Erreur", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Alerte créée" });
      setOpen(false);
      setForm({ blood_type: "", hospital: "", city: "", contact: "", urgency_level: "high" });
      fetchData();
    }
  };

  const toggleActive = async (id: string, current: boolean) => {
    await supabase.from("alerts").update({ is_active: !current }).eq("id", id);
    fetchData();
  };

  const deleteAlert = async (id: string) => {
    await supabase.from("alerts").delete().eq("id", id);
    fetchData();
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Alertes urgentes ({alerts.length})</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" />Nouvelle alerte</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Créer une alerte urgente</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Groupe sanguin requis</Label><Input value={form.blood_type} onChange={(e) => setForm({ ...form, blood_type: e.target.value })} placeholder="O+, A-, AB+..." /></div>
              <div><Label>Hôpital</Label><Input value={form.hospital} onChange={(e) => setForm({ ...form, hospital: e.target.value })} /></div>
              <div><Label>Ville</Label><Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
              <div><Label>Contact</Label><Input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></div>
              <div>
                <Label>Niveau d'urgence</Label>
                <Select value={form.urgency_level} onValueChange={(v) => setForm({ ...form, urgency_level: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="critical">Critique</SelectItem>
                    <SelectItem value="high">Élevé</SelectItem>
                    <SelectItem value="medium">Moyen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={createAlert} className="w-full">Publier l'alerte</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Groupe</TableHead>
                <TableHead>Hôpital</TableHead>
                <TableHead>Ville</TableHead>
                <TableHead>Urgence</TableHead>
                <TableHead>Active</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-bold text-primary">{a.blood_type}</TableCell>
                  <TableCell>{a.hospital}</TableCell>
                  <TableCell>{a.city}</TableCell>
                  <TableCell><Badge variant={a.urgency_level === "critical" ? "destructive" : "secondary"}>{a.urgency_level}</Badge></TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={() => toggleActive(a.id, a.is_active)}>
                      {a.is_active ? "✅" : "❌"}
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => deleteAlert(a.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                  </TableCell>
                </TableRow>
              ))}
              {!alerts.length && (
                <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">Aucune alerte</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminAlerts;
