import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { BookOpen, Calendar, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface Homework {
  id: number;
  title: string;
  description: string;
  subject: string;
  teacher: string;
  dueDate: string;
  completed: boolean;
  urgent: boolean;
}

export default function StudentHomework() {
  const [homeworks, setHomeworks] = useState<Homework[]>([
    {
      id: 1,
      title: 'Exercices chapitre 5',
      description: 'Faire les exercices 1 à 10 page 45',
      subject: 'Mathématiques',
      teacher: 'Mme. Dupont',
      dueDate: '2024-11-20',
      completed: false,
      urgent: true,
    },
    {
      id: 2,
      title: 'Dissertation',
      description: 'Rédiger une dissertation sur le thème "L\'éducation est-elle un droit ou un privilège?"',
      subject: 'Français',
      teacher: 'M. Leroy',
      dueDate: '2024-11-22',
      completed: false,
      urgent: false,
    },
    {
      id: 3,
      title: 'Compte rendu TP',
      description: 'Rédiger le compte rendu du TP sur les réactions chimiques',
      subject: 'Physique-Chimie',
      teacher: 'Mme. Petit',
      dueDate: '2024-11-25',
      completed: true,
      urgent: false,
    },
    {
      id: 4,
      title: 'Exposé sur la Renaissance',
      description: 'Préparer un exposé de 10 minutes sur la Renaissance italienne',
      subject: 'Histoire-Géographie',
      teacher: 'M. Bernard',
      dueDate: '2024-11-28',
      completed: false,
      urgent: false,
    },
  ]);

  const toggleComplete = (id: number) => {
    setHomeworks(homeworks.map(h => 
      h.id === id ? { ...h, completed: !h.completed } : h
    ));
  };

  const pendingHomeworks = homeworks.filter(h => !h.completed);
  const completedHomeworks = homeworks.filter(h => h.completed);

  const isUrgent = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diffTime = due.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3 && diffDays >= 0;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mes devoirs</h1>
        <p className="text-muted-foreground mt-1">
          {pendingHomeworks.length} devoir{pendingHomeworks.length > 1 ? 's' : ''} à rendre
        </p>
      </div>

      {pendingHomeworks.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">À faire</h2>
          {pendingHomeworks.map((homework) => (
            <Card 
              key={homework.id} 
              className={`hover:shadow-medium transition-all ${
                isUrgent(homework.dueDate) ? 'border-l-4 border-l-destructive' : ''
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start gap-4">
                  <Checkbox
                    checked={homework.completed}
                    onCheckedChange={() => toggleComplete(homework.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-lg">{homework.title}</CardTitle>
                      {isUrgent(homework.dueDate) && (
                        <Badge variant="destructive" className="gap-1">
                          <AlertCircle className="h-3 w-3" />
                          Urgent
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="flex flex-wrap items-center gap-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        {homework.subject}
                      </span>
                      <span>•</span>
                      <span>{homework.teacher}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(homework.dueDate).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                        })}
                      </span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              {homework.description && (
                <CardContent>
                  <p className="text-sm text-foreground ml-10">{homework.description}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}

      {completedHomeworks.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Terminés</h2>
          {completedHomeworks.map((homework) => (
            <Card key={homework.id} className="opacity-60 hover:opacity-100 transition-opacity">
              <CardHeader className="pb-3">
                <div className="flex items-start gap-4">
                  <Checkbox
                    checked={homework.completed}
                    onCheckedChange={() => toggleComplete(homework.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-lg line-through">{homework.title}</CardTitle>
                      <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                        Terminé
                      </Badge>
                    </div>
                    <CardDescription className="flex flex-wrap items-center gap-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        {homework.subject}
                      </span>
                      <span>•</span>
                      <span>{homework.teacher}</span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      {homeworks.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Aucun devoir pour le moment</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
