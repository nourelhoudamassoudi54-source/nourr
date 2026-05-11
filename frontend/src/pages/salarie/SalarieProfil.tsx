import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function SalarieProfil() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <DashboardLayout requiredRole="SALARIE">
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mon profil</h1>
          <p className="text-muted-foreground text-sm mt-1">Complétez vos informations personnelles</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-salarie-light text-salarie text-lg font-semibold">
                  {user.prenom[0]}{user.nom[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-lg font-semibold">{user.prenom} {user.nom}</h2>
                <p className="text-sm text-muted-foreground">{user.poste}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Separator />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Prénom</Label><Input defaultValue={user.prenom} /></div>
              <div className="space-y-2"><Label>Nom</Label><Input defaultValue={user.nom} /></div>
              <div className="space-y-2"><Label>Email</Label><Input defaultValue={user.email} type="email" /></div>
              <div className="space-y-2"><Label>Téléphone</Label><Input defaultValue="06 12 34 56 78" /></div>
              <div className="space-y-2"><Label>Adresse</Label><Input placeholder="Votre adresse" /></div>
              <div className="space-y-2"><Label>Date de naissance</Label><Input type="date" /></div>
            </div>
            <Separator />
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Contact d'urgence</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Nom</Label><Input placeholder="Nom du contact" /></div>
                <div className="space-y-2"><Label>Téléphone</Label><Input placeholder="Numéro" /></div>
              </div>
            </div>
            <Button onClick={() => toast.success("Profil mis à jour !")}>Enregistrer</Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
