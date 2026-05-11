import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { taches } from "@/data/mockData";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Circle, Clock, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ManagerTaches() {
  return (
    <DashboardLayout requiredRole="MANAGER">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tâches de l'équipe</h1>
          <p className="text-muted-foreground text-sm mt-1">Suivez et validez les tâches de vos salariés</p>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">Toutes</TabsTrigger>
            <TabsTrigger value="a_faire">À faire</TabsTrigger>
            <TabsTrigger value="en_cours">En cours</TabsTrigger>
            <TabsTrigger value="terminees">Terminées</TabsTrigger>
          </TabsList>

          {["all", "a_faire", "en_cours", "terminees"].map(tab => (
            <TabsContent key={tab} value={tab} className="space-y-3 mt-4">
              {taches
                .filter(t => tab === "all" || (tab === "a_faire" && t.statut === "A_FAIRE") || (tab === "en_cours" && t.statut === "EN_COURS") || (tab === "terminees" && t.statut === "TERMINEE"))
                .map(t => (
                  <Card key={t.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        {t.termine ? <CheckCircle2 className="h-5 w-5 text-success mt-0.5 shrink-0" /> : t.statut === "EN_COURS" ? <Clock className="h-5 w-5 text-warning mt-0.5 shrink-0" /> : <Circle className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />}
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-medium">{t.titre}</p>
                              <p className="text-xs text-muted-foreground">{t.description}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-xs text-muted-foreground hidden sm:block">{t.dateEcheance}</span>
                              <StatusBadge status={t.statut} />
                            </div>
                          </div>
                          {!t.termine && (
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" onClick={() => toast.success("Tâche validée !")}>
                                <CheckCircle2 className="h-3.5 w-3.5 mr-1" />Valider
                              </Button>
                              <Button size="sm" variant="ghost" className="text-muted-foreground">
                                <MessageSquare className="h-3.5 w-3.5 mr-1" />Commenter
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
