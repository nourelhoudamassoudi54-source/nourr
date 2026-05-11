import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { salaries, managers } from "@/data/mockData";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft, Send, Phone, Mail, Building2, Briefcase, CalendarDays } from "lucide-react";
import { useState } from "react";

interface Message {
  id: string;
  contenu: string;
  auteur: "moi" | "autre";
  date: string;
}

export default function AdminProfilUtilisateur() {
  const { type, id } = useParams<{ type: string; id: string }>();
  const navigate = useNavigate();

  const person = type === "manager"
    ? managers.find(m => m.id === id)
    : salaries.find(s => s.id === id);

  const [messages, setMessages] = useState<Message[]>([
    { id: "1", contenu: "Bonjour, comment avance votre onboarding ?", auteur: "moi", date: "10:30" },
    { id: "2", contenu: "Bonjour ! Tout se passe bien, merci.", auteur: "autre", date: "10:32" },
    { id: "3", contenu: "N'hésitez pas si vous avez des questions.", auteur: "moi", date: "10:33" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  if (!person) {
    return (
      <DashboardLayout requiredRole="ADMIN_RH">
        <div className="text-center py-20">
          <p className="text-muted-foreground">Utilisateur introuvable.</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4 mr-2" />Retour
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      contenu: newMessage.trim(),
      auteur: "moi",
      date: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
    }]);
    setNewMessage("");
  };

  const initials = `${person.prenom[0]}${person.nom[0]}`;
  const isManager = type === "manager";
  const colorClass = isManager ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700";

  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2">
          <ArrowLeft className="h-4 w-4" />Retour
        </Button>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Card */}
          <Card className="lg:col-span-1">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-4">
              <Avatar className="h-24 w-24">
                <AvatarFallback className={`${colorClass} text-2xl font-bold`}>
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold">{person.prenom} {person.nom}</h2>
                <Badge variant="outline" className="mt-1">
                  {isManager ? "Manager" : "Salarié"}
                </Badge>
              </div>

              <div className="w-full space-y-3 text-sm text-left">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{person.poste}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{person.departement}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="truncate">{person.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{person.telephone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>Depuis le {person.dateDebut}</span>
                </div>
              </div>

              {!isManager && "progression" in person && (
                <div className="w-full pt-2">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Progression onboarding</span>
                    <span>{(person as any).progression}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${(person as any).progression}%` }}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Chat Card */}
          <Card className="lg:col-span-2 flex flex-col">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-lg">
                💬 Discussion avec {person.prenom} {person.nom}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-4 h-[400px]">
                <div className="space-y-3">
                  {messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.auteur === "moi" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                          msg.auteur === "moi"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        <p>{msg.contenu}</p>
                        <p className={`text-[10px] mt-1 ${
                          msg.auteur === "moi" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}>
                          {msg.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="border-t p-4 flex gap-2">
                <Input
                  placeholder="Écrire un message..."
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSend()}
                  className="flex-1"
                />
                <Button onClick={handleSend} size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
