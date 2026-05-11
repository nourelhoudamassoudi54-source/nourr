"use client";

import { useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function CreateParcoursModal({ onCreated }: any) {
  const [open, setOpen] = useState(false);
  const [intitule, setIntitule] = useState("");
  const [description, setDescription] = useState("");
  const [taches, setTaches] = useState<any[]>([]);

  const addTache = () => {
    setTaches([
      ...taches,
      {
        titre: "",
        description: "",
      },
    ]);
  };

  const updateTache = (index: number, field: string, value: string) => {
    const newTaches = [...taches];
    newTaches[index][field] = value;
    setTaches(newTaches);
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:3000/parcours", {
        intitule,
        description,
        taches,
      });

      onCreated(res.data); // تحديث الواجهة
      setOpen(false);
      setIntitule("");
      setDescription("");
      setTaches([]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nouveau parcours
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Créer un parcours</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Nom */}
          <div>
            <label className="text-sm font-medium">Nom du parcours</label>
            <input
              className="w-full border rounded-md p-2 mt-1"
              value={intitule}
              onChange={(e) => setIntitule(e.target.value)}
              placeholder="Ex: IT Onboarding"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium">Description</label>
            <textarea
              className="w-full border rounded-md p-2 mt-1"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description..."
            />
          </div>

          {/* Tâches */}
          <div>
            <label className="text-sm font-medium">Tâches</label>

            {taches.map((t, i) => (
              <div key={i} className="border p-2 rounded-md mt-2 space-y-2">
                <input
                  className="w-full border p-1"
                  placeholder="Titre"
                  value={t.titre}
                  onChange={(e) =>
                    updateTache(i, "titre", e.target.value)
                  }
                />
                <input
                  className="w-full border p-1"
                  placeholder="Description"
                  value={t.description}
                  onChange={(e) =>
                    updateTache(i, "description", e.target.value)
                  }
                />
              </div>
            ))}

            <Button
              variant="outline"
              className="mt-2 w-full"
              onClick={addTache}
            >
              + Ajouter tâche
            </Button>
          </div>

          <Button onClick={handleSubmit} className="w-full">
            Créer le parcours
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}