import { useState, useEffect } from "react";
import axios from "axios";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminManagers() {
  const [managers, setManagers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    motDePasse: "123456",
    equipe: ""
  });

  const fetchManagers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/managers");
      setManagers(res.data);
    } catch (err) {
      toast.error("خطأ في جلب البيانات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchManagers(); }, []);

  const handleCreate = async () => {
    try {
      await axios.post("http://localhost:5000/managers", formData);
      toast.success("تمت إضافة المدير");
      setOpen(false);
      fetchManagers();
    } catch (err) {
      toast.error("فشلت عملية الإضافة");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:5000/managers/${id}`);
      setManagers(managers.filter(m => m.id !== id));
      toast.success("تم الحذف");
    } catch (err) {
      toast.error("خطأ في الحذف");
    }
  };

  const filtered = managers.filter(m =>
    `${m.utilisateur?.prenom} ${m.utilisateur?.nom}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Managers</h1>
            <p className="text-sm text-muted-foreground">{managers.length} managers au total</p>
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-2" /> <span>Ajouter</span></Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Nouveau Manager</DialogTitle></DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Prénom</Label>
                    <Input placeholder="Sami" onChange={(e) => setFormData({...formData, prenom: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Nom</Label>
                    <Input placeholder="Ben Ahmed" onChange={(e) => setFormData({...formData, nom: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="sami@onboard.fr" onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Équipe</Label>
                  <Input placeholder="Ex: Tech" onChange={(e) => setFormData({...formData, equipe: e.target.value})} />
                </div>
                <Button className="w-full" onClick={handleCreate}>Enregistrer</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher..." className="pl-9" onChange={(e) => setSearch(e.target.value)} />
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Manager</TableHead>
                    <TableHead>Équipe</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length > 0 ? (
                    filtered.map((m) => (
                      <TableRow key={m.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{m.utilisateur?.nom?.[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{m.utilisateur?.prenom} {m.utilisateur?.nom}</div>
                              <div className="text-xs text-muted-foreground">{m.utilisateur?.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{m.equipe || "General"}</TableCell>
                        <TableCell>
                          <Badge variant={m.utilisateur?.actif ? "default" : "secondary"}>
                            {m.utilisateur?.actif ? "Actif" : "Inactif"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(m.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="h-24 text-center">Aucun manager trouvé.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}