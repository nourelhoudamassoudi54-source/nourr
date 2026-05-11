import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Upload, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const BASE_URL = "http://localhost:5000";

const DOCS = [
  { key: "diplome", label: "Diplôme", required: true },
  { key: "cin", label: "CIN / Pièce d'identité", required: true },
  { key: "cv", label: "CV", required: true },
  { key: "photo", label: "Photo de profil", required: true },
  { key: "autre", label: "Autre document", required: false },
];

export default function CompleteProfilPage() {
  const navigate = useNavigate();
  const [postes, setPostes] = useState([]);
  const [formData, setFormData] = useState({ prenom: "", nom: "", telephone: "", posteId: "" });
  const [docs, setDocs] = useState<Record<string, File | null>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${BASE_URL}/postes`)
      .then(r => r.json())
      .then(setPostes)
      .catch(() => toast.error("Erreur chargement postes"));
  }, []);

  const handleDocChange = (key: string, file: File | null) => {
    setDocs(prev => ({ ...prev, [key]: file }));
  };

  const handleSubmit = async () => {
    if (!formData.prenom || !formData.nom) return toast.error("Prénom et Nom sont obligatoires");

    const userId = localStorage.getItem("pending_user_id");
    if (!userId) { toast.error("Session expirée"); navigate("/login"); return; }

    setLoading(true);
    try {
      // ✅ 1. رفع الوثائق
      const hasFiles = Object.values(docs).some(f => f !== null);
      if (hasFiles) {
        const fd = new FormData();
        Object.entries(docs).forEach(([key, file]) => { if (file) fd.append(key, file); });
        const uploadRes = await fetch(`${BASE_URL}/documents/upload/${userId}`, { method: "POST", body: fd });
        if (!uploadRes.ok) { toast.error("Erreur upload documents"); setLoading(false); return; }
      }

      // ✅ 2. إرسال بيانات الملف
      const res = await fetch(`${BASE_URL}/auth/complete-profil`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: parseInt(userId),
          prenom: formData.prenom,
          nom: formData.nom,
          telephone: formData.telephone,
          posteId: formData.posteId ? parseInt(formData.posteId) : null,
        }),
      });

      if (res.ok) {
        toast.success("Profil envoyé pour validation !");
        localStorage.removeItem("pending_user_id");
        navigate("/login");
      } else {
        const err = await res.json();
        toast.error(err.message || "Erreur envoi profil");
      }
    } catch { toast.error("Erreur serveur"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Complétez votre profil</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Renseignez vos informations, choisissez le poste souhaité et téléchargez vos documents.
          </p>
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Informations personnelles</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Prénom *</Label>
                <Input value={formData.prenom} onChange={e => setFormData({ ...formData, prenom: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Nom *</Label>
                <Input value={formData.nom} onChange={e => setFormData({ ...formData, nom: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Téléphone</Label>
              <Input placeholder="+216 ..." value={formData.telephone} onChange={e => setFormData({ ...formData, telephone: e.target.value })} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Poste souhaité</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Choisissez le poste qui correspond à votre diplôme.</p>
            <Select onValueChange={v => setFormData({ ...formData, posteId: v })}>
              <SelectTrigger><SelectValue placeholder="Sélectionner un poste" /></SelectTrigger>
              <SelectContent>
                {postes.map((p: any) => (
                  <SelectItem key={p.id} value={p.id.toString()}>{p.titre}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Documents</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">Téléchargez tous les documents requis (PDF, JPG, PNG — max 10 Mo).</p>
            {DOCS.map(doc => (
              <div key={doc.key} className="flex items-center justify-between border rounded-lg px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{doc.label}</span>
                  {doc.required && <Badge variant="outline" className="text-xs">Obligatoire</Badge>}
                  {docs[doc.key] && <CheckCircle className="h-4 w-4 text-green-600" />}
                </div>
                <label className="cursor-pointer">
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden"
                    onChange={e => handleDocChange(doc.key, e.target.files?.[0] || null)} />
                  <Button variant="outline" size="sm" asChild>
                    <span>
                      <Upload className="mr-2 h-4 w-4" />
                      {docs[doc.key] ? "✓ " + docs[doc.key]!.name.substring(0, 12) + "..." : "Ajouter"}
                    </span>
                  </Button>
                </label>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSubmit} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
            {loading ? "Envoi en cours..." : "Envoyer pour validation"}
          </Button>
        </div>
      </div>
    </div>
  );
}