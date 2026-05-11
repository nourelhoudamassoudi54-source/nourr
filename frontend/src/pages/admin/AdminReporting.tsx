import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KpiCard } from "@/components/shared/KpiCard";
import { kpiData, chartData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

export default function AdminReporting() {
  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reporting</h1>
          <p className="text-muted-foreground text-sm mt-1">Statistiques et indicateurs clés</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Taux d'avancement" value={`${kpiData.tauxAvancement}%`} icon={<TrendingUp className="h-5 w-5" />} accentColor="bg-admin-light text-admin" />
          <KpiCard title="Tâches terminées" value={kpiData.tachesTerminees} icon={<CheckCircle className="h-5 w-5" />} accentColor="bg-success/10 text-success" />
          <KpiCard title="Tâches en retard" value={kpiData.tachesEnRetard} icon={<AlertTriangle className="h-5 w-5" />} accentColor="bg-destructive/10 text-destructive" />
          <KpiCard title="Parcours en cours" value={kpiData.parcoursEnCours} icon={<Clock className="h-5 w-5" />} accentColor="bg-warning/10 text-warning" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Évolution des onboardings</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData.monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                  <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="onboardings" stroke="hsl(221,83%,53%)" strokeWidth={2} dot={{ r: 4 }} name="Démarrés" />
                  <Line type="monotone" dataKey="termines" stroke="hsl(152,69%,41%)" strokeWidth={2} dot={{ r: 4 }} name="Terminés" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Répartition par département</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData.byDepartement} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="departement" type="category" tick={{ fontSize: 12 }} width={90} />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(221,83%,53%)" radius={[0, 4, 4, 0]} name="Salariés" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
