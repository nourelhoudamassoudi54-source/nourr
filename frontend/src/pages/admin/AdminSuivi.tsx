import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { salaries } from "@/data/mockData";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function AdminSuivi() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all"
    ? salaries
    : filter === "en_cours" ? salaries.filter(s => s.progression > 0 && s.progression < 100)
    : filter === "termine" ? salaries.filter(s => s.progression === 100)
    : salaries.filter(s => s.progression === 0);

  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Suivi RH</h1>
            <p className="text-muted-foreground text-sm mt-1">Suivez l'avancement de chaque salarié</p>
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="en_cours">En cours</SelectItem>
              <SelectItem value="termine">Terminés</SelectItem>
              <SelectItem value="en_attente">En attente</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(s => (
            <Card key={s.id}>
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-admin-light text-admin text-sm font-medium">{s.prenom[0]}{s.nom[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{s.prenom} {s.nom}</p>
                    <p className="text-xs text-muted-foreground">{s.poste}</p>
                  </div>
                </div>
                <ProgressBar value={s.progression} label="Progression" size="md" />
                <div className="flex items-center justify-between mt-3">
                  <Badge variant="outline" className="text-xs">{s.departement}</Badge>
                  <StatusBadge status={s.progression === 100 ? "VALIDE" : s.progression > 0 ? "EN_COURS" : "EN_ATTENTE"} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
