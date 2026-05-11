import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { CheckCircle2, Lock } from "lucide-react";

export default function ActivatePage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [activated, setActivated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Le mot de passe doit contenir au moins 8 caractères");
      return;
    }
    if (password !== confirm) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }
    setActivated(true);
    toast.success("Compte activé avec succès !");
  };

  if (activated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md text-center shadow-lg">
          <CardContent className="pt-8 pb-8 space-y-4">
            <CheckCircle2 className="h-16 w-16 mx-auto text-success" />
            <h2 className="text-xl font-bold">Compte activé !</h2>
            <p className="text-muted-foreground text-sm">Vous pouvez maintenant vous connecter à votre espace.</p>
            <Button onClick={() => window.location.href = "/login"} className="mt-4">
              Se connecter
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl gradient-admin text-primary-foreground font-bold text-xl">
            ON
          </div>
          <h1 className="text-2xl font-bold">Activation du compte</h1>
          <p className="text-muted-foreground text-sm">Définissez votre mot de passe pour activer votre compte</p>
        </div>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Créer un mot de passe</CardTitle>
            <CardDescription>Minimum 8 caractères</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Mot de passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Confirmer le mot de passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="pl-9" required />
                </div>
              </div>
              <Button type="submit" className="w-full">Activer mon compte</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
