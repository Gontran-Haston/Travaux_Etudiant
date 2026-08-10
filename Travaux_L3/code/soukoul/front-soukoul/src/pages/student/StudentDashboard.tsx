import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Calendar, ClipboardList, TrendingUp } from 'lucide-react';

const stats = [
  { title: 'Moyenne générale', value: '14.5', icon: TrendingUp, description: 'Ce trimestre' },
  { title: 'Cours restants', value: '4', icon: BookOpen, description: "Aujourd'hui" },
  { title: 'Devoirs', value: '3', icon: ClipboardList, description: 'À rendre' },
  { title: 'Absences', value: '2', icon: Calendar, description: 'Ce mois' },
];

const upcomingClasses = [
  { time: '10:00', subject: 'Histoire-Géographie', teacher: 'M. Bernard', room: 'Salle 302' },
  { time: '11:00', subject: 'Anglais', teacher: 'Mme. Smith', room: 'Salle 105' },
  { time: '14:00', subject: 'SVT', teacher: 'M. Martin', room: 'Labo 2' },
];

const upcomingHomework = [
  { subject: 'Mathématiques', title: 'Exercices chapitre 5', dueDate: '15 Nov', urgent: true },
  { subject: 'Français', title: 'Dissertation', dueDate: '18 Nov', urgent: false },
  { subject: 'Physique', title: 'Compte rendu TP', dueDate: '20 Nov', urgent: false },
];

export default function StudentDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Tableau de bord</h1>
        <p className="text-muted-foreground mt-1">Bienvenue dans votre espace élève</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:shadow-medium transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-accent" />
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
            <CardTitle>Prochains cours</CardTitle>
            <CardDescription>Votre emploi du temps pour aujourd'hui</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((course, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="text-sm font-semibold text-accent w-14">
                    {course.time}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{course.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {course.teacher} • {course.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Devoirs à rendre</CardTitle>
            <CardDescription>Vos prochaines échéances</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingHomework.map((homework, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-foreground">{homework.title}</p>
                      {homework.urgent && (
                        <Badge variant="destructive" className="text-xs">Urgent</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{homework.subject}</p>
                  </div>
                  <Badge variant="outline">{homework.dueDate}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
