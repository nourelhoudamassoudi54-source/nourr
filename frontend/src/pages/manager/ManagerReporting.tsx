import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KpiCard } from "@/components/shared/KpiCard";
import { kpiData, chartData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, CheckCircle, AlertTriangle, Target } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ManagerReporting() {
  return (
    <DashboardLayout requiredRole="MANAGER">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reporting</h1>
          <p className="text-muted-foreground text-sm mt-1">Indicateurs de performance de l'équipe</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Taux d'avancement" value={`${kpiData.tauxAvancement}%`} icon={<TrendingUp className="h-5 w-5" />} accentColor="bg-manager-light text-manager" />
          <KpiCard title="Tâches terminées" value={kpiData.tachesTerminees} icon={<CheckCircle className="h-5 w-5" />} accentColor="bg-success/10 text-success" />
          <KpiCard title="Tâches en retard" value={kpiData.tachesEnRetard} icon={<AlertTriangle className="h-5 w-5" />} accentColor="bg-destructive/10 text-destructive" />
          <KpiCard title="Taux complétion parcours" value={`${kpiData.tauxCompletion}%`} icon={<Target className="h-5 w-5" />} accentColor="bg-manager-light text-manager" />
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Activité mensuelle</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="onboardings" fill="hsl(271,81%,56%)" radius={[4, 4, 0, 0]} name="Démarrés" />
                <Bar dataKey="termines" fill="hsl(152,69%,41%)" radius={[4, 4, 0, 0]} name="Terminés" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
