import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KpiCard } from "@/components/shared/KpiCard";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { salaries, kpiData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UsersRound, TrendingUp, CheckCircle, AlertTriangle } from "lucide-react";

export default function ManagerDashboard() {
  const team = salaries.slice(0, 4);
  return (
    <DashboardLayout requiredRole="MANAGER">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tableau de bord</h1>
          <p className="text-muted-foreground text-sm mt-1">Vue d'ensemble de votre équipe</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Mon équipe" value={team.length} icon={<UsersRound className="h-5 w-5" />} accentColor="bg-manager-light text-manager" />
          <KpiCard title="Taux d'avancement" value={`${kpiData.tauxAvancement}%`} icon={<TrendingUp className="h-5 w-5" />} accentColor="bg-manager-light text-manager" />
          <KpiCard title="Tâches terminées" value={kpiData.tachesTerminees} icon={<CheckCircle className="h-5 w-5" />} accentColor="bg-success/10 text-success" />
          <KpiCard title="En retard" value={kpiData.tachesEnRetard} icon={<AlertTriangle className="h-5 w-5" />} accentColor="bg-destructive/10 text-destructive" />
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Progression de l'équipe</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            {team.map(s => (
              <div key={s.id} className="flex items-center gap-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-manager-light text-manager text-xs font-medium">{s.prenom[0]}{s.nom[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium">{s.prenom} {s.nom}</p>
                    <StatusBadge status={s.progression === 100 ? "VALIDE" : s.progression > 0 ? "EN_COURS" : "EN_ATTENTE"} />
                  </div>
                  <ProgressBar value={s.progression} size="sm" showPercentage />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
