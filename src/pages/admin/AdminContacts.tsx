import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const AdminContacts = () => {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);

  const fetchData = async () => {
    const { data } = await supabase.from("contacts").select("*").order("created_at", { ascending: false });
    setContacts(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const markRead = async (id: string) => {
    await supabase.from("contacts").update({ is_read: true }).eq("id", id);
    fetchData();
  };

  const openMessage = (msg: any) => {
    setSelected(msg);
    if (!msg.is_read) markRead(msg.id);
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  const unread = contacts.filter((c) => !c.is_read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="font-display text-2xl font-bold">Messages ({contacts.length})</h2>
        {unread > 0 && <Badge variant="destructive">{unread} non lu{unread > 1 ? "s" : ""}</Badge>}
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Objet</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Lu</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contacts.map((c) => (
                <TableRow key={c.id} className={!c.is_read ? "bg-primary/5" : ""}>
                  <TableCell className="font-medium">{c.name || "—"}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.subject || "—"}</TableCell>
                  <TableCell>{new Date(c.created_at).toLocaleDateString("fr-FR")}</TableCell>
                  <TableCell>{c.is_read ? "✅" : "🔴"}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => openMessage(c)}><Eye className="w-4 h-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
              {!contacts.length && (
                <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">Aucun message</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Message de {selected?.name || selected?.email}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">{selected?.email} — {selected?.subject}</p>
            <p className="whitespace-pre-wrap">{selected?.message}</p>
            <p className="text-xs text-muted-foreground">{selected && new Date(selected.created_at).toLocaleString("fr-FR")}</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminContacts;
