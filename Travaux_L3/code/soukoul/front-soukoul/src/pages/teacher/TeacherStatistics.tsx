import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, Users, Award, BookOpen, AlertCircle, Download } from 'lucide-react';

const classStats = [
  { class: '3ème A', students: 28, average: 14.2, attendance: 95 },
  { class: '3ème B', students: 26, average: 13.8, attendance: 92 },
  { class: '4ème A', students: 30, average: 15.1, attendance: 94 },
  { class: '4ème B', students: 27, average: 12.9, attendance: 89 },
  { class: '5ème A', students: 25, average: 16.3, attendance: 96 },
  { class: '5ème B', students: 29, average: 14.7, attendance: 93 },
  { class: '5ème C', students: 24, average: 13.5, attendance: 90 },
];

const performanceData = [
  { range: '16-20', count: 32, percentage: 26 },
  { range: '12-16', count: 58, percentage: 47 },
  { range: '10-12', count: 24, percentage: 19 },
  { range: '0-10', count: 10, percentage: 8 },
];

export default function TeacherStatistics() {
  const totalStudents = classStats.reduce((acc, c) => acc + c.students, 0);
  const globalAverage = (classStats.reduce((acc, c) => acc + c.average * c.students, 0) / totalStudents).toFixed(2);
  const globalAttendance = Math.round(classStats.reduce((acc, c) => acc + c.attendance, 0) / classStats.length);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Statistiques</h1>
          <p className="text-muted-foreground mt-1">Analyses et performances des classes</p>
        </div>
        <Button onClick={() => {}} className="gap-2">
          <Download className="h-4 w-4" />
          Télécharger le rapport
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total élèves
            </CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{totalStudents}</div>
            <p className="text-xs text-muted-foreground mt-1">Toutes classes confondues</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Moyenne générale
            </CardTitle>
            <BarChart3 className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{globalAverage}/20</div>
            <p className="text-xs text-success mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +0.5 ce trimestre
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Assiduité
            </CardTitle>
            <Award className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{globalAttendance}%</div>
            <p className="text-xs text-muted-foreground mt-1">Taux de présence moyen</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-medium transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Classes
            </CardTitle>
            <BookOpen className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{classStats.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Classes enseignées</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Performances par classe</CardTitle>
            <CardDescription>Moyennes et assiduité</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {classStats.map((cls) => (
                <div key={cls.class} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{cls.class}</p>
                      <p className="text-sm text-muted-foreground">{cls.students} élèves</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{cls.average}/20</p>
                      <p className="text-sm text-muted-foreground">{cls.attendance}% présence</p>
                    </div>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${(cls.average / 20) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribution des notes</CardTitle>
            <CardDescription>Répartition des résultats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceData.map((data) => (
                <div key={data.range} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{data.range}/20</span>
                    <span className="text-sm text-muted-foreground">
                      {data.count} élèves ({data.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${data.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-warning" />
            Points d'attention
          </CardTitle>
          <CardDescription>Élèves nécessitant un suivi particulier</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <p className="font-medium text-foreground">4ème B - 3 élèves en difficulté</p>
              <p className="text-sm text-muted-foreground mt-1">Moyenne inférieure à 10/20</p>
            </div>
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <p className="font-medium text-foreground">3ème B - Taux d'absence élevé</p>
              <p className="text-sm text-muted-foreground mt-1">2 élèves avec plus de 10% d'absences</p>
            </div>
            <div className="p-3 rounded-lg bg-info/10 border border-info/20">
              <p className="font-medium text-foreground">5ème A - Excellentes performances</p>
              <p className="text-sm text-muted-foreground mt-1">Moyenne de classe supérieure à 16/20</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
