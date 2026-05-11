import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2, ListChecks } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function AdminPostes() {
  const navigate = useNavigate();
  const [postes, setPostes] = useState([]);
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: "", titre: "", description: "", departement: "" });

  const fetchPostes = async () => {
    try {
      const res = await fetch("http://localhost:5000/postes");
      const data = await res.json();
      setPostes(data);
    } catch (err) {
      console.error("Erreur fetching:", err);
      toast.error("Impossible de charger les postes");
    }
  };

  useEffect(() => { fetchPostes(); }, []);

  const handleSave = async () => {
    if (!formData.titre) return toast.error("Le titre est obligatoire");

    const url = isEditing
      ? `http://localhost:5000/postes/${formData.id}`
      : "http://localhost:5000/postes";

    const method = isEditing ? "PATCH" : "POST";

    // ✅ Ne pas envoyer l'id lors de la création
    const body = isEditing
      ? formData
      : { titre: formData.titre, description: formData.description, departement: formData.departement };

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        toast.success(isEditing ? "Poste mis à jour !" : "Poste créé avec succès !");
        setOpen(false);
        fetchPostes();
      } else {
        const err = await response.json();
        toast.error(err?.message || "Erreur serveur");
      }
    } catch (err) {
      toast.error("Erreur de connexion au serveur");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Voulez-vous vraiment supprimer ce poste ?")) return;
    try {
      const res = await fetch(`http://localhost:5000/postes/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Poste supprimé");
        fetchPostes();
      }
    } catch (err) {
      toast.error("Erreur lors de la suppression");
    }
  };

  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Gestion des Postes</h1>
            <p className="text-sm text-slate-500"> </p>
          </div>
          <Button
            onClick={() => {
              setIsEditing(false);
              setFormData({ id: "", titre: "", description: "", departement: "" });
              setOpen(true);
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="mr-2 h-4 w-4" /> Nouveau poste
          </Button>
        </div>

        <Card className="border-none shadow-sm">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-semibold">Intitulé du Poste</TableHead>
                <TableHead className="font-semibold">Département</TableHead>
                <TableHead className="font-semibold">Parcours d'intégration</TableHead>
                <TableHead className="text-right font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {postes.map((p: any) => (
                <TableRow key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="font-medium text-slate-700">{p.titre}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                      {p.departement}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {p.parcoursTemplate ? (
                      <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">Configuré</Badge>
                    ) : (
                      <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50">Non configuré</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/admin/parcours/${p.id}`)}
                      className="text-blue-600 border-blue-200 hover:bg-blue-50"
                    >
                      <ListChecks className="mr-2 h-4 w-4" /> Configurer Parcours
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-500"
                      onClick={() => { setIsEditing(true); setFormData(p); setOpen(true); }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => handleDelete(p.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-blue-700">
                {isEditing ? "Modifier le poste" : "Créer un nouveau poste"}
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="titre">Titre du poste</Label>
                <Input
                  id="titre"
                  value={formData.titre}
                  onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                  placeholder="ex: Développeur React"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dept">Département</Label>
                <Input
                  id="dept"
                  value={formData.departement}
                  onChange={(e) => setFormData({ ...formData, departement: e.target.value })}
                  placeholder="ex: IT / Ressources Humaines"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="desc">Description (Optionnel)</Label>
                <Input
                  id="desc"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSave} className="w-full bg-blue-600">
                {isEditing ? "Enregistrer les modifications" : "Créer le poste"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}