import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Calendar, BookOpen, Trash2, Edit } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Homework {
  id: number;
  title: string;
  description: string;
  class: string;
  dueDate: string;
  subject: string;
}

const classes = ['3ème A', '3ème B', '4ème A', '4ème B', '5ème A', '5ème B', '5ème C'];

export default function TeacherHomework() {
  const [homeworks, setHomeworks] = useState<Homework[]>([
    {
      id: 1,
      title: 'Exercices chapitre 5',
      description: 'Faire les exercices 1 à 10 page 45',
      class: '3ème A',
      dueDate: '2024-11-20',
      subject: 'Mathématiques',
    },
    {
      id: 2,
      title: 'Compte rendu TP',
      description: 'Rédiger le compte rendu du TP sur les réactions chimiques',
      class: '4ème B',
      dueDate: '2024-11-22',
      subject: 'Physique-Chimie',
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newHomework, setNewHomework] = useState({
    title: '',
    description: '',
    class: '',
    dueDate: '',
    subject: 'Mathématiques',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newHomework.title || !newHomework.class || !newHomework.dueDate) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (editingId !== null) {
      setHomeworks(homeworks.map(h => 
        h.id === editingId 
          ? { ...h, ...newHomework }
          : h
      ));
      toast.success('Devoir modifié avec succès');
    } else {
      const homework: Homework = {
        id: Date.now(),
        ...newHomework,
      };
      setHomeworks([homework, ...homeworks]);
      toast.success('Devoir ajouté avec succès');
    }

    setNewHomework({
      title: '',
      description: '',
      class: '',
      dueDate: '',
      subject: 'Mathématiques',
    });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (homework: Homework) => {
    setNewHomework({
      title: homework.title,
      description: homework.description,
      class: homework.class,
      dueDate: homework.dueDate,
      subject: homework.subject,
    });
    setEditingId(homework.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    setHomeworks(homeworks.filter(h => h.id !== id));
    toast.success('Devoir supprimé');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des devoirs</h1>
          <p className="text-muted-foreground mt-1">Créez et gérez les devoirs à donner</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="h-4 w-4" />
          Nouveau devoir
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId !== null ? 'Modifier le devoir' : 'Nouveau devoir'}</CardTitle>
            <CardDescription>Remplissez les informations du devoir</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Titre du devoir *</Label>
                  <Input
                    id="title"
                    placeholder="Ex: Exercices chapitre 5"
                    value={newHomework.title}
                    onChange={(e) => setNewHomework({ ...newHomework, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="class">Classe *</Label>
                  <Select
                    value={newHomework.class}
                    onValueChange={(value) => setNewHomework({ ...newHomework, class: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir une classe" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Matière</Label>
                  <Input
                    id="subject"
                    placeholder="Mathématiques"
                    value={newHomework.subject}
                    onChange={(e) => setNewHomework({ ...newHomework, subject: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Date d'échéance *</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newHomework.dueDate}
                    onChange={(e) => setNewHomework({ ...newHomework, dueDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Détails du devoir..."
                  value={newHomework.description}
                  onChange={(e) => setNewHomework({ ...newHomework, description: e.target.value })}
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit">{editingId !== null ? 'Modifier le devoir' : 'Créer le devoir'}</Button>
                <Button type="button" variant="outline" onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setNewHomework({
                    title: '',
                    description: '',
                    class: '',
                    dueDate: '',
                    subject: 'Mathématiques',
                  });
                }}>
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {homeworks.map((homework) => (
          <Card key={homework.id} className="hover:shadow-medium transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-lg">{homework.title}</CardTitle>
                    <Badge variant="outline">{homework.class}</Badge>
                  </div>
                  <CardDescription className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3 w-3" />
                      {homework.subject}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(homework.dueDate).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(homework)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(homework.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            {homework.description && (
              <CardContent>
                <p className="text-sm text-foreground">{homework.description}</p>
              </CardContent>
            )}
          </Card>
        ))}

        {homeworks.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Aucun devoir créé pour le moment</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
