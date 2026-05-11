import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { taches } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

export default function SalarieTaches() {
  const [tasks, setTasks] = useState(taches);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, termine: !t.termine, statut: !t.termine ? "TERMINEE" as const : "A_FAIRE" as const } : t
    ));
    toast.success("Tâche mise à jour !");
  };

  return (
    <DashboardLayout requiredRole="SALARIE">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mes tâches</h1>
          <p className="text-muted-foreground text-sm mt-1">{tasks.filter(t => t.termine).length}/{tasks.length} terminées</p>
        </div>

        <div className="space-y-3">
          {tasks.map(t => (
            <Card key={t.id}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox checked={t.termine} onCheckedChange={() => toggleTask(t.id)} className="mt-1" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className={`text-sm font-medium ${t.termine ? "line-through text-muted-foreground" : ""}`}>{t.titre}</p>
                        <p className="text-xs text-muted-foreground mt-1">{t.description}</p>
                      </div>
                      <StatusBadge status={t.statut} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Échéance : {t.dateEcheance}</p>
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
