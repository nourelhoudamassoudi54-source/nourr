import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KpiCard } from "@/components/shared/KpiCard";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { taches, parcours } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Route, ListTodo, CheckCircle, Clock } from "lucide-react";

export default function SalarieDashboard() {
  const myParcours = parcours[0];
  const myTaches = taches;
  const done = myTaches.filter(t => t.termine).length;
  const pending = myTaches.filter(t => !t.termine).length;

  return (
    <DashboardLayout requiredRole="SALARIE">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Bienvenue, Lucas 👋</h1>
          <p className="text-muted-foreground text-sm mt-1">Votre espace d'onboarding personnel</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Ma progression" value={`${myParcours.progression}%`} icon={<Route className="h-5 w-5" />} accentColor="bg-salarie-light text-salarie" />
          <KpiCard title="Tâches à faire" value={pending} icon={<ListTodo className="h-5 w-5" />} accentColor="bg-warning/10 text-warning" />
          <KpiCard title="Tâches terminées" value={done} icon={<CheckCircle className="h-5 w-5" />} accentColor="bg-success/10 text-success" />
          <KpiCard title="Échéance parcours" value={myParcours.dateFin} icon={<Clock className="h-5 w-5" />} accentColor="bg-salarie-light text-salarie" />
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">{myParcours.intitule}</CardTitle>
              <StatusBadge status={myParcours.statut} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ProgressBar value={myParcours.progression} label="Progression globale" size="lg" />
            <div className="space-y-2 mt-4">
              {myTaches.slice(0, 4).map(t => (
                <div key={t.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  {t.termine ? <CheckCircle className="h-4 w-4 text-success shrink-0" /> : <Clock className="h-4 w-4 text-muted-foreground shrink-0" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{t.titre}</p>
                  </div>
                  <StatusBadge status={t.statut} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
