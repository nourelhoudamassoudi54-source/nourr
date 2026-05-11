import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { parcours, taches } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock } from "lucide-react";

export default function SalarieParcours() {
  const myParcours = parcours[0];

  return (
    <DashboardLayout requiredRole="SALARIE">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mon parcours</h1>
          <p className="text-muted-foreground text-sm mt-1">{myParcours.intitule}</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Détails du parcours</CardTitle>
              <StatusBadge status={myParcours.statut} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{myParcours.description}</p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <span>Début : {myParcours.dateDebut}</span>
              <span>Fin : {myParcours.dateFin}</span>
            </div>
            <ProgressBar value={myParcours.progression} label="Progression" size="lg" />
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Étapes du parcours</h2>
          {taches.map((t, i) => (
            <Card key={t.id} className={t.termine ? "opacity-75" : ""}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center gap-1">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                      t.termine ? "bg-success text-success-foreground" : t.statut === "EN_COURS" ? "bg-warning text-warning-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      {t.ordre}
                    </div>
                    {i < taches.length - 1 && <div className="w-0.5 h-8 bg-border" />}
                  </div>
                  <div className="flex-1 space-y-1 pb-2">
                    <div className="flex items-center justify-between">
                      <p className={`text-sm font-medium ${t.termine ? "line-through text-muted-foreground" : ""}`}>{t.titre}</p>
                      <StatusBadge status={t.statut} />
                    </div>
                    <p className="text-xs text-muted-foreground">{t.description}</p>
                    <p className="text-xs text-muted-foreground">Échéance : {t.dateEcheance}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
