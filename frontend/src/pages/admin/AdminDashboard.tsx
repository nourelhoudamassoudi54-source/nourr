import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KpiCard } from "@/components/shared/KpiCard";
import { kpiData, chartData, salaries } from "@/data/mockData";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, UserCheck, Clock, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const PIE_COLORS = ["hsl(221,83%,53%)", "hsl(271,81%,56%)", "hsl(152,69%,41%)", "hsl(38,92%,50%)", "hsl(0,84%,60%)"];

export default function AdminDashboard() {
  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tableau de bord</h1>
          <p className="text-muted-foreground text-sm mt-1">Vue d'ensemble de l'onboarding</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Total salariés" value={kpiData.totalSalaries} icon={<Users className="h-5 w-5" />} trend={{ value: 12, positive: true }} accentColor="bg-admin-light text-admin" />
          <KpiCard title="Onboardings en cours" value={kpiData.onboardingEnCours} icon={<Clock className="h-5 w-5" />} accentColor="bg-warning/10 text-warning" />
          <KpiCard title="Taux de complétion" value={`${kpiData.tauxCompletion}%`} icon={<TrendingUp className="h-5 w-5" />} trend={{ value: 5, positive: true }} accentColor="bg-success/10 text-success" />
          <KpiCard title="Parcours validés" value={kpiData.parcoursValides} icon={<UserCheck className="h-5 w-5" />} accentColor="bg-admin-light text-admin" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Onboardings par mois</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData.monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                  <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="onboardings" fill="hsl(221,83%,53%)" radius={[4, 4, 0, 0]} name="Démarrés" />
                  <Bar dataKey="termines" fill="hsl(152,69%,41%)" radius={[4, 4, 0, 0]} name="Terminés" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Par département</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={chartData.byDepartement} dataKey="count" nameKey="departement" cx="50%" cy="50%" outerRadius={90} label={({ departement, count }) => `${departement} (${count})`} labelLine={false}>
                    {chartData.byDepartement.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Salariés récents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {salaries.slice(0, 4).map((s) => (
                <div key={s.id} className="flex items-center gap-4">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-admin-light text-admin text-xs font-medium">
                      {s.prenom[0]}{s.nom[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{s.prenom} {s.nom}</p>
                    <p className="text-xs text-muted-foreground">{s.poste}</p>
                  </div>
                  <ProgressBar value={s.progression} size="sm" className="w-32 hidden sm:block" />
                  <StatusBadge status={s.progression === 100 ? "VALIDE" : s.progression > 0 ? "EN_COURS" : "EN_ATTENTE"} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
