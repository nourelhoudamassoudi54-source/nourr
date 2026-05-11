import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, XCircle, Loader2, Eye, Clock, FileText } from "lucide-react";
import { toast } from "sonner";
 
const BASE_URL = "http://localhost:5000";
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});
 
type Statut = "en_attente" | "valide" | "refuse";
 
interface Candidat {
  id: number;
  email: string;
  nom: string;
  prenom: string | null;
  telephone: string | null;
  statutValidation: Statut;
  motifRefus: string | null;
  createdAt: string;
  salarie?: {
    poste?: { titre: string; departement: string | null } | null;
  } | null;
}
 
interface DocFile {
  nom: string;
  url: string;
}
 
export default function AdminValidation() {
  const [tab, setTab] = useState<Statut>("en_attente");
  const [candidats, setCandidats] = useState<Candidat[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Candidat | null>(null);
  const [docs, setDocs] = useState<DocFile[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [showRefus, setShowRefus] = useState(false);
  const [motif, setMotif] = useState("");
  const [acting, setActing] = useState(false);
  const [roleChoisi, setRoleChoisi] = useState<"SALARIE" | "MANAGER">("SALARIE");
 
  useEffect(() => { loadCandidats(); }, [tab]);
 
  async function loadCandidats() {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/validations?statut=${tab}`, {
        headers: getHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        setCandidats(data);
      } else {
        toast.error("Erreur chargement");
      }
    } catch {
      toast.error("Erreur de connexion");
    } finally {
      setLoading(false);
    }
  }
 
  async function openDetail(p: Candidat) {
    setSelected(p);
    setDocs([]);
    setLoadingDocs(true);
    try {
      const res = await fetch(`${BASE_URL}/documents/${p.id}`, {
        headers: getHeaders(),
      });
      if (res.ok) {
        const data = await res.json();
        setDocs(data.files || []);
      }
    } catch {
      setDocs([]);
    } finally {
      setLoadingDocs(false);
    }
  }
 
  async function handleValider() {
    if (!selected) return;
    setActing(true);
    try {
      const res = await fetch(`${BASE_URL}/validations/${selected.id}/valider`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({ role: roleChoisi }),
      });
      if (res.ok) {
        toast.success(`${selected.prenom ?? ""} ${selected.nom} validé(e) en tant que ${roleChoisi === "MANAGER" ? "Manager" : "Salarié"}`);
        setSelected(null);
        setRoleChoisi("SALARIE");
        loadCandidats();
      } else {
        const err = await res.json();
        toast.error(err.message || "Erreur validation");
      }
    } catch {
      toast.error("Erreur serveur");
    } finally {
      setActing(false);
    }
  }
 
  async function handleRefuser() {
    if (!selected || !motif.trim()) { toast.error("Indiquez un motif"); return; }
    setActing(true);
    try {
      const res = await fetch(`${BASE_URL}/validations/${selected.id}/refuser`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify({ motif: motif.trim() }),
      });
      if (res.ok) {
        toast.success("Dossier refusé");
        setShowRefus(false);
        setMotif("");
        setSelected(null);
        loadCandidats();
      } else {
        const err = await res.json();
        toast.error(err.message || "Erreur refus");
      }
    } catch {
      toast.error("Erreur serveur");
    } finally {
      setActing(false);
    }
  }
 
  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Validation des candidatures</h1>
          <p className="text-sm text-slate-500">Examinez les dossiers des candidats et attribuez-leur un rôle.</p>
        </div>
 
        <Tabs value={tab} onValueChange={(v) => setTab(v as Statut)}>
          <TabsList>
            <TabsTrigger value="en_attente"><Clock className="mr-1.5 h-4 w-4" />En attente</TabsTrigger>
            <TabsTrigger value="valide"><CheckCircle2 className="mr-1.5 h-4 w-4" />Validés</TabsTrigger>
            <TabsTrigger value="refuse"><XCircle className="mr-1.5 h-4 w-4" />Refusés</TabsTrigger>
          </TabsList>
        </Tabs>
 
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : candidats.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              Aucun dossier {tab === "en_attente" ? "en attente" : tab === "valide" ? "validé" : "refusé"}.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {candidats.map((p) => {
              const initials = `${(p.prenom ?? "")[0] ?? ""}${(p.nom ?? "")[0] ?? ""}`.toUpperCase() || "??";
              return (
                <Card key={p.id}>
                  <CardContent className="flex flex-wrap items-center gap-4 p-4">
                    <Avatar><AvatarFallback>{initials}</AvatarFallback></Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{p.prenom} {p.nom}</p>
                        {p.statutValidation === "en_attente" && (
                          <Badge variant="outline" className="text-amber-600 border-amber-300">Candidat — en attente</Badge>
                        )}
                        {p.statutValidation === "valide" && (
                          <Badge className="bg-green-600 text-white">Validé</Badge>
                        )}
                        {p.statutValidation === "refuse" && (
                          <Badge variant="destructive">Refusé</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{p.email}</p>
                      <p className="text-xs text-muted-foreground">
                        Poste demandé : {p.salarie?.poste?.titre ?? "—"}
                        {p.salarie?.poste?.departement ? ` (${p.salarie.poste.departement})` : ""}
                      </p>
                      {p.motifRefus && (
                        <p className="mt-1 text-xs text-destructive">Motif : {p.motifRefus}</p>
                      )}
                    </div>
                    <Button variant="outline" size="sm" onClick={() => openDetail(p)}>
                      <Eye className="mr-2 h-4 w-4" />Examiner
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
 
        {/* Dialog détail */}
        <Dialog open={!!selected} onOpenChange={(o) => { if (!o) { setSelected(null); setDocs([]); } }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selected?.prenom} {selected?.nom}</DialogTitle>
            </DialogHeader>
            {selected && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-muted-foreground">Email :</span> {selected.email}</div>
                  <div><span className="text-muted-foreground">Téléphone :</span> {selected.telephone ?? "—"}</div>
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Poste demandé :</span> {selected.salarie?.poste?.titre ?? "—"}
                  </div>
                </div>
 
                {/* Documents */}
                <div>
                  <Label className="mb-2 block">Documents fournis</Label>
                  {loadingDocs ? (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" /> Chargement...
                    </div>
                  ) : docs.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Aucun document.</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {docs.map((d) => (
                        <li key={d.url} className="flex items-center justify-between rounded border bg-muted/30 px-3 py-2 text-sm">
                          <span className="flex items-center gap-2 truncate">
                            <FileText className="h-4 w-4 shrink-0" />
                            <span className="truncate">{d.nom}</span>
                          </span>
                          <a
                            href={`${BASE_URL}${d.url}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 hover:underline ml-2 shrink-0"
                          >
                            Ouvrir
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
 
                {selected.statutValidation === "en_attente" && (
                  <div className="rounded-lg border bg-muted/30 p-3">
                    <Label className="mb-2 block">Attribuer un rôle</Label>
                    <Select value={roleChoisi} onValueChange={(v) => setRoleChoisi(v as "SALARIE" | "MANAGER")}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="SALARIE">Salarié</SelectItem>
                        <SelectItem value="MANAGER">Manager</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Le candidat aura accès à l'interface correspondante après validation.
                    </p>
                  </div>
                )}
              </div>
            )}
            <DialogFooter className="gap-2">
              {selected?.statutValidation === "en_attente" && (
                <>
                  <Button variant="outline" onClick={() => setShowRefus(true)} disabled={acting}>
                    <XCircle className="mr-2 h-4 w-4" />Refuser
                  </Button>
                  <Button onClick={handleValider} disabled={acting} className="bg-green-600 hover:bg-green-700 text-white">
                    {acting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle2 className="mr-2 h-4 w-4" />}
                    Valider et activer
                  </Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
 
        {/* Dialog refus */}
        <Dialog open={showRefus} onOpenChange={setShowRefus}>
          <DialogContent>
            <DialogHeader><DialogTitle>Refuser le dossier</DialogTitle></DialogHeader>
            <div className="space-y-2">
              <Label>Motif du refus</Label>
              <Textarea
                rows={4}
                value={motif}
                onChange={(e) => setMotif(e.target.value)}
                placeholder="Ex: diplôme illisible, poste non compatible..."
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowRefus(false)}>Annuler</Button>
              <Button variant="destructive" onClick={handleRefuser} disabled={acting}>
                {acting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Confirmer le refus
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}