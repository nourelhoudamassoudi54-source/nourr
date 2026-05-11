import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Video, ClipboardList, CheckCircle2, UserCog, FileText } from "lucide-react";
import { toast } from "sonner";

// تعريف أنواع المهام
type TacheType = 'SIMPLE' | 'FORMATION' | 'QUIZ' | 'CHECKPOINT' | 'ENTRETIEN';

export default function AdminPostes() {
  const [postes, setPostes] = useState([]);
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // الحالة متاع الفورم شاملة الـ Parcours
  const [formData, setFormData] = useState({ 
    id: "", 
    titre: "", 
    description: "", 
    departement: "",
    tasks: [] as any[] // هنا باش نخزنو المهام متاع الـ Parcours
  });

  const fetchPostes = async () => {
    try {
      const res = await fetch("http://localhost:5000/postes");
      const data = await res.json();
      setPostes(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchPostes(); }, []);

  // إضافة مهمة جديدة فارغة للـ Parcours
  const addTask = () => {
    const newTask = {
      id: Date.now().toString(),
      titre: "",
      type: "SIMPLE" as TacheType,
      description: "",
      videoUrl: "", // للـ Formation
      scoreMin: 5   // للـ Quiz
    };
    setFormData({ ...formData, tasks: [...formData.tasks, newTask] });
  };

  const removeTask = (id: string) => {
    setFormData({ ...formData, tasks: formData.tasks.filter(t => t.id !== id) });
  };

  const updateTask = (id: string, field: string, value: any) => {
    const newTasks = formData.tasks.map(t => t.id === id ? { ...t, [field]: value } : t);
    setFormData({ ...formData, tasks: newTasks });
  };

  const handleSave = async () => {
    if (!formData.titre) return toast.error("Le titre est obligatoire");
    
    const url = isEditing ? `http://localhost:5000/postes/${formData.id}` : "http://localhost:5000/postes";
    const method = isEditing ? "PATCH" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success("Poste et Parcours enregistrés !");
        setOpen(false);
        fetchPostes();
      }
    } catch (err) { toast.error("Erreur de connexion"); }
  };

  return (
    <DashboardLayout requiredRole="ADMIN_RH">
      <div className="space-y-6 p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Gestion des Postes & Parcours</h1>
          <Button onClick={() => { setIsEditing(false); setFormData({id:"", titre:"", description:"", departement:"", tasks:[]}); setOpen(true); }}>
            <Plus className="mr-2 h-4 w-4" /> Nouveau poste
          </Button>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{isEditing ? "Modifier" : "Créer"} Poste & Parcours d'intégration</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6 py-4">
              {/* القسم 1: معلومات الـ Poste */}
              <div className="grid grid-cols-2 gap-4 border-b pb-4">
                <div className="space-y-2">
                  <Label>Titre du poste</Label>
                  <Input value={formData.titre} onChange={(e) => setFormData({...formData, titre: e.target.value})} placeholder="ex: Développeur Fullstack" />
                </div>
                <div className="space-y-2">
                  <Label>Département</Label>
                  <Input value={formData.departement} onChange={(e) => setFormData({...formData, departement: e.target.value})} placeholder="ex: IT" />
                </div>
              </div>

              {/* القسم 2: بناء الـ Parcours (Tasks) */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" /> Étapes du Parcours
                  </h3>
                  <Button variant="outline" size="sm" onClick={addTask}>
                    <Plus className="w-4 h-4 mr-1" /> Ajouter une étape
                  </Button>
                </div>

                {formData.tasks.map((task, index) => (
                  <div key={task.id} className="p-4 border rounded-lg bg-muted/30 space-y-3 relative">
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-500" onClick={() => removeTask(task.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2">
                        <Label>Titre de l'étape {index + 1}</Label>
                        <Input value={task.titre} onChange={(e) => updateTask(task.id, 'titre', e.target.value)} placeholder="Nom de la tâche..." />
                      </div>
                      <div>
                        <Label>Type</Label>
                        <Select value={task.type} onValueChange={(v) => updateTask(task.id, 'type', v)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="SIMPLE">Simple (Dépôt doc)</SelectItem>
                            <SelectItem value="FORMATION">Formation (Vidéo)</SelectItem>
                            <SelectItem value="QUIZ">Quiz (Test)</SelectItem>
                            <SelectItem value="CHECKPOINT">Checkpoint (Manager)</SelectItem>
                            <SelectItem value="ENTRETIEN">Entretien Final</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* خيارات إضافية حسب النوع */}
                    {task.type === 'FORMATION' && (
                      <div className="flex items-center gap-2 bg-blue-50 p-2 rounded">
                        <Video className="w-4 h-4 text-blue-500" />
                        <Input placeholder="Lien de la vidéo (YouTube/Drive)" value={task.videoUrl} onChange={(e) => updateTask(task.id, 'videoUrl', e.target.value)} />
                      </div>
                    )}
                    {task.type === 'QUIZ' && (
                      <div className="flex items-center gap-4 bg-purple-50 p-2 rounded">
                        <ClipboardList className="w-4 h-4 text-purple-500" />
                        <Label className="text-xs">Score minimum pour réussir :</Label>
                        <Input type="number" className="w-20" value={task.scoreMin} onChange={(e) => updateTask(task.id, 'scoreMin', e.target.value)} />
                      </div>
                    )}
                  </div>
                ))}

                {formData.tasks.length === 0 && (
                  <p className="text-center text-muted-foreground text-sm py-4 border-dashed border-2 rounded-lg">
                    Aucune étape ajoutée. Le salarié n'aura pas de parcours.
                  </p>
                )}
              </div>
            </div>

            <DialogFooter>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={handleSave}>
                Enregistrer le Poste et son Parcours
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* جدول عرض الـ Postes */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Poste</TableHead>
                <TableHead>Département</TableHead>
                <TableHead>Nb Étapes</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {postes.map((p: any) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.titre}</TableCell>
                  <TableCell><Badge variant="secondary">{p.departement}</Badge></TableCell>
                  <TableCell>{p.tasks?.length || 0} étapes</TableCell>
                  <TableCell className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => { setIsEditing(true); setFormData(p); setOpen(true); }}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-red-500"><Trash2 className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </DashboardLayout>
  );
}