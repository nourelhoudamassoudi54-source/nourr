import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { salaries } from "@/data/mockData";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function ManagerEquipe() {
  const [search, setSearch] = useState("");
  const team = salaries.slice(0, 4).filter(s =>
    `${s.prenom} ${s.nom}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout requiredRole="MANAGER">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Mon équipe</h1>
            <p className="text-muted-foreground text-sm mt-1">{team.length} membres</p>
          </div>
          <Button variant="outline" onClick={() => toast.success("Export en cours...")}>
            <Download className="h-4 w-4 mr-2" />Exporter
          </Button>
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {team.map(s => (
            <Card key={s.id}>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-manager-light text-manager font-medium">{s.prenom[0]}{s.nom[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{s.prenom} {s.nom}</p>
                    <p className="text-sm text-muted-foreground">{s.poste}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant="outline" className="text-xs">{s.departement}</Badge>
                  <span>·</span>
                  <span>Début : {s.dateDebut}</span>
                </div>
                <ProgressBar value={s.progression} label="Onboarding" />
                <div className="flex justify-end">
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
