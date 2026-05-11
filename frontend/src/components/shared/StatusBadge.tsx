import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Status = "EN_COURS" | "TERMINE" | "EN_ATTENTE" | "VALIDE" | "A_FAIRE" | "TERMINEE";

const CONFIG: Record<Status, { label: string; className: string }> = {
  EN_COURS: { label: "En cours", className: "bg-info/10 text-info border-info/20" },
  A_FAIRE: { label: "À faire", className: "bg-muted text-muted-foreground border-border" },
  TERMINEE: { label: "Terminée", className: "bg-success/10 text-success border-success/20" },
  TERMINE: { label: "Terminé", className: "bg-success/10 text-success border-success/20" },
  EN_ATTENTE: { label: "En attente", className: "bg-warning/10 text-warning border-warning/20" },
  VALIDE: { label: "Validé", className: "bg-success/10 text-success border-success/20" },
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const config = CONFIG[status] || { label: status, className: "" };
  return (
    <Badge variant="outline" className={cn("text-xs font-medium", config.className, className)}>
      {config.label}
    </Badge>
  );
}
