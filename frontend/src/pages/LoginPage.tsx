import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Lock, Mail } from "lucide-react";
 
const BASE_URL = "http://localhost:5000";
 
export default function LoginPage() {
  const [tab, setTab] = useState("connexion");
  const { login } = useAuth();
  const navigate = useNavigate();
 
  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingLogin, setLoadingLogin] = useState(false);
 
  // Register state
  const [regPrenom, setRegPrenom] = useState("");
  const [regNom, setRegNom] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [loadingReg, setLoadingReg] = useState(false);
 
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingLogin(true);
    const success = await login(email, password);
    setLoadingLogin(false);
    if (success) {
      toast.success("Connexion réussie !");
      const stored = JSON.parse(localStorage.getItem("onboard_user") || "{}");
      const base = stored.role === "ADMIN_RH" ? "/admin" : stored.role === "MANAGER" ? "/manager" : "/salarie";
      navigate(`${base}/dashboard`);
    } else {
      toast.error("Email ou mot de passe incorrect");
    }
  };
 
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regPrenom || !regNom || !regEmail || !regPassword) {
      return toast.error("Tous les champs sont obligatoires");
    }
    setLoadingReg(true);
    try {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prenom: regPrenom,
          nom: regNom,
          email: regEmail,
          motDePasse: regPassword,
          role: "SALARIE",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        toast.success("Compte créé ! Complétez votre profil.");
        localStorage.setItem("pending_user_id", data.id.toString());
        navigate("/complete-profil");
      } else {
        const err = await res.json();
        toast.error(err.message || "Erreur lors de l'inscription");
      }
    } catch {
      toast.error("Erreur serveur");
    } finally {
      setLoadingReg(false);
    }
  };
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
 
        {/* ── Logo + Titre ── */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center">
            <img
              src="/hr-logo.png"
              alt="HR Maps"
              className="h-16 w-16 rounded-xl object-cover shadow-md"
              onError={(e) => {
                // Fallback si image non trouvée
                const t = e.currentTarget;
                t.style.display = 'none';
                const div = document.createElement('div');
                div.className = 'inline-flex h-16 w-16 items-center justify-center rounded-xl bg-red-500 text-white font-bold text-xl';
                div.innerText = 'HR';
                t.parentNode?.appendChild(div);
              }}
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">HR Maps</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Plateforme de gestion d'onboarding
            </p>
          </div>
        </div>
 
        {/* ── Card ── */}
        <Card className="shadow-lg border-border/50">
          <CardContent className="pt-6">
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="w-full mb-6">
                <TabsTrigger value="connexion" className="flex-1">Connexion</TabsTrigger>
                <TabsTrigger value="inscription" className="flex-1">Inscription</TabsTrigger>
              </TabsList>
 
              {/* ===== CONNEXION ===== */}
              <TabsContent value="connexion">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Adresse email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="nom@entreprise.fr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-9"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Mot de passe</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-9"
                        required
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-red-600 text-white"
                    disabled={loadingLogin}
                  >
                    {loadingLogin ? "Connexion..." : "Se connecter"}
                  </Button>
                </form>
              </TabsContent>
 
              {/* ===== INSCRIPTION ===== */}
              <TabsContent value="inscription">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Prénom</Label>
                      <Input
                        placeholder="Prénom"
                        value={regPrenom}
                        onChange={(e) => setRegPrenom(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Nom</Label>
                      <Input
                        placeholder="Nom"
                        value={regNom}
                        onChange={(e) => setRegNom(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Email professionnel</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="nom@entreprise.fr"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="pl-9"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Mot de passe</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="pl-9"
                        required
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-red-600 text-white"
                    disabled={loadingReg}
                  >
                    {loadingReg ? "Création..." : "Créer mon compte"}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    Premier accès via invitation ?{" "}
                    <span
                      className="text-red-500 cursor-pointer hover:underline"
                      onClick={() => navigate("/activate")}
                    >
                      Activer mon compte
                    </span>
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );}
