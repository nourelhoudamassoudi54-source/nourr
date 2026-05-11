import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Loader2, ChevronDown, ChevronUp, FileText, Send, MessageSquare, CheckCheck } from "lucide-react";
import { toast } from "sonner";

const BASE_URL = "http://localhost:5000";
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

const PARCOURS_ETAPES = [
  "Accueil RH",
  "Formation initiale",
  "Intégration équipe",
  "Validation manager",
  "Intégration officielle",
];

interface Salarie {
  id: number;
  progression: number;
  profilComplet: boolean;
  createdAt?: string;
  utilisateur: { nom: string; prenom: string; email: string; };
  poste?: { titre: string } | null;
}

export default function AdminSalaries() {
  const [salaries, setSalaries] = useState<Salarie[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => { fetchSalaries(); }, []);

  async function fetchSalaries() {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/salaries`, { headers: getHeaders() });
      if (res.ok) {
        const data = await res.json();
        setSalaries(data.filter((s: Salarie) => s.profilComplet || s.progression >= 100));
      }
    } catch {
      toast.error("Erreur de connexion");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-4 p-6">
        <div>
          <h1 className="text-2xl font-bold">Salariés</h1>
          <p className="text-sm text-muted-foreground">
            Salariés ayant complété leur intégration officielle.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : salaries.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              Aucun salarié n'a encore complété son intégration.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {salaries.map((s) => {
              const isOpen = expanded === s.id;
              const initials = `${s.utilisateur?.prenom?.[0] ?? ""}${s.utilisateur?.nom?.[0] ?? ""}`.toUpperCase();
              const etapeIndex = Math.floor((s.progression / 100) * PARCOURS_ETAPES.length);

              return (
                <Card key={s.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div
                      className="flex items-center gap-4 p-4 cursor-pointer hover:bg-muted/30 transition-colors"
                      onClick={() => setExpanded(isOpen ? null : s.id)}
                    >
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{s.utilisateur?.prenom} {s.utilisateur?.nom}</p>
                          <Badge className="bg-blue-600 text-white text-xs">Salarié</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {s.utilisateur?.email} — {s.poste?.titre ?? "—"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Intégré le {s.createdAt ? new Date(s.createdAt).toLocaleDateString("fr-FR") : "—"}
                        </p>
                      </div>
                      {isOpen
                        ? <ChevronUp className="h-4 w-4 text-muted-foreground" />
                        : <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      }
                    </div>

                    {isOpen && (
                      <div className="border-t px-4 pb-4 space-y-4 pt-3">
                        {/* Parcours */}
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                            Parcours d'onboarding
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {PARCOURS_ETAPES.map((etape, i) => (
                              <Badge
                                key={etape}
                                variant="outline"
                                className={
                                  i < etapeIndex
                                    ? "bg-green-600 text-white border-green-600 text-xs"
                                    : "text-muted-foreground text-xs"
                                }
                              >
                                {i < etapeIndex && <CheckCheck className="mr-1 h-3 w-3" />}
                                {etape}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Feedbacks */}
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                            Feedbacks Manager
                          </p>
                          <div className="rounded border bg-muted/20 p-3 text-sm flex items-start gap-2">
                            <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs text-muted-foreground">
                                Manager — {new Date().toLocaleDateString("fr-FR")}
                              </p>
                              <p className="text-sm mt-1">
                                En attente du premier feedback manager après la période d'intégration.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <FileText className="mr-2 h-4 w-4" /> Bilan d'intégration ↗
                          </Button>
                          <Button variant="outline" size="sm">
                            <Send className="mr-2 h-4 w-4" /> Documents à envoyer ↗
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}