import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const subjects = [
  { name: 'Mathématiques', grades: [15, 12, 18, 14], average: 14.75, classAverage: 12.5, trend: 'up' },
  { name: 'Français', grades: [13, 14, 12, 15], average: 13.5, classAverage: 13.0, trend: 'up' },
  { name: 'Histoire-Géographie', grades: [16, 15, 14], average: 15.0, classAverage: 14.2, trend: 'stable' },
  { name: 'Anglais', grades: [17, 16, 18], average: 17.0, classAverage: 14.5, trend: 'up' },
  { name: 'Physique-Chimie', grades: [11, 13, 10, 14], average: 12.0, classAverage: 12.8, trend: 'down' },
  { name: 'SVT', grades: [14, 15, 13], average: 14.0, classAverage: 13.5, trend: 'stable' },
  { name: 'Espagnol', grades: [12, 11, 13], average: 12.0, classAverage: 11.5, trend: 'up' },
  { name: 'EPS', grades: [16, 15], average: 15.5, classAverage: 14.0, trend: 'stable' },
];

const getGradeColor = (grade: number) => {
  if (grade >= 16) return 'bg-success text-success-foreground';
  if (grade >= 12) return 'bg-info text-info-foreground';
  if (grade >= 10) return 'bg-warning text-warning-foreground';
  return 'bg-destructive text-destructive-foreground';
};

const TrendIcon = ({ trend }: { trend: string }) => {
  if (trend === 'up') return <TrendingUp className="h-4 w-4 text-success" />;
  if (trend === 'down') return <TrendingDown className="h-4 w-4 text-destructive" />;
  return <Minus className="h-4 w-4 text-muted-foreground" />;
};

export default function StudentGrades() {
  const generalAverage = subjects.reduce((acc, s) => acc + s.average, 0) / subjects.length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mes notes</h1>
        <p className="text-muted-foreground mt-1">Résultats du trimestre en cours</p>
      </div>

      <Card className="bg-gradient-to-r from-primary/10 to-accent/10">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Moyenne générale</p>
              <p className="text-4xl font-bold text-foreground">{generalAverage.toFixed(2)}/20</p>
            </div>
            <Badge className={getGradeColor(generalAverage)} variant="secondary">
              {generalAverage >= 14 ? 'Très bien' : generalAverage >= 12 ? 'Bien' : generalAverage >= 10 ? 'Assez bien' : 'À améliorer'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {subjects.map((subject) => (
          <Card key={subject.name}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CardTitle className="text-lg">{subject.name}</CardTitle>
                  <TrendIcon trend={subject.trend} />
                </div>
                <Badge className={getGradeColor(subject.average)}>
                  {subject.average.toFixed(2)}/20
                </Badge>
              </div>
              <CardDescription>
                Moyenne de classe: {subject.classAverage}/20
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {subject.grades.map((grade, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50"
                  >
                    <span className="text-xs text-muted-foreground">DS{index + 1}</span>
                    <Badge variant="outline" className={getGradeColor(grade)}>
                      {grade}/20
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
