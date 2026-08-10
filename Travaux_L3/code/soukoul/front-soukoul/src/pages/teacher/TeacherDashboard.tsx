import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookOpen, Calendar, ClipboardList } from 'lucide-react';

const stats = [
  { title: 'Élèves', value: '124', icon: Users, description: 'Total des élèves' },
  { title: 'Cours', value: '6', icon: BookOpen, description: 'Cours cette semaine' },
  { title: 'Devoirs', value: '8', icon: ClipboardList, description: 'À corriger' },
  { title: 'Réunions', value: '2', icon: Calendar, description: 'Cette semaine' },
];

const upcomingClasses = [
  { time: '08:00', subject: 'Mathématiques', class: '3ème A', room: 'Salle 201' },
  { time: '10:00', subject: 'Mathématiques', class: '4ème B', room: 'Salle 105' },
  { time: '14:00', subject: 'Mathématiques', class: '5ème C', room: 'Salle 201' },
];

export default function TeacherDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Tableau de bord</h1>
        <p className="text-muted-foreground mt-1">Bienvenue dans votre espace enseignant</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:shadow-medium transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Cours du jour</CardTitle>
            <CardDescription>Votre emploi du temps pour aujourd'hui</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((course, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="text-sm font-semibold text-primary w-14">
                    {course.time}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{course.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {course.class} • {course.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>Accès directs aux fonctionnalités</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-left">
                <ClipboardList className="h-6 w-6 text-primary mb-2" />
                <p className="font-medium text-foreground">Saisir notes</p>
                <p className="text-xs text-muted-foreground">Entrer les résultats</p>
              </button>
              <button className="p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-left">
                <Users className="h-6 w-6 text-primary mb-2" />
                <p className="font-medium text-foreground">Appel</p>
                <p className="text-xs text-muted-foreground">Faire l'appel</p>
              </button>
              <button className="p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-left">
                <BookOpen className="h-6 w-6 text-primary mb-2" />
                <p className="font-medium text-foreground">Devoirs</p>
                <p className="text-xs text-muted-foreground">Gérer les devoirs</p>
              </button>
              <button className="p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-left">
                <Calendar className="h-6 w-6 text-primary mb-2" />
                <p className="font-medium text-foreground">Planning</p>
                <p className="text-xs text-muted-foreground">Voir le planning</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
