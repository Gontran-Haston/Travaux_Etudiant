import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

const classes = ['3ème A', '3ème B', '4ème A', '4ème B', '5ème A', '5ème B', '5ème C'];

const studentsGrades: Record<string, Array<{ name: string; grades: number[]; average: number }>> = {
  '3ème A': [
    { name: 'Martin Lucas', grades: [15, 12, 18, 14], average: 14.75 },
    { name: 'Bernard Emma', grades: [17, 16, 15, 18], average: 16.5 },
    { name: 'Petit Thomas', grades: [12, 10, 14, 11], average: 11.75 },
    { name: 'Robert Marie', grades: [19, 18, 17, 20], average: 18.5 },
    { name: 'Durand Pierre', grades: [8, 10, 9, 12], average: 9.75 },
  ],
  '4ème B': [
    { name: 'Moreau Julie', grades: [14, 13, 16, 15], average: 14.5 },
    { name: 'Simon Antoine', grades: [11, 12, 10, 13], average: 11.5 },
    { name: 'Laurent Sarah', grades: [16, 17, 18, 16], average: 16.75 },
  ],
};

const getGradeColor = (grade: number) => {
  if (grade >= 16) return 'bg-success text-success-foreground';
  if (grade >= 12) return 'bg-info text-info-foreground';
  if (grade >= 10) return 'bg-warning text-warning-foreground';
  return 'bg-destructive text-destructive-foreground';
};

export default function TeacherGrades() {
  const [selectedClass, setSelectedClass] = useState('3ème A');

  const students = studentsGrades[selectedClass] || [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion des notes</h1>
          <p className="text-muted-foreground mt-1">Consultez et gérez les notes de vos élèves</p>
        </div>
        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Choisir une classe" />
          </SelectTrigger>
          <SelectContent>
            {classes.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Notes - {selectedClass}</CardTitle>
          <CardDescription>
            {students.length} élèves • Mathématiques
          </CardDescription>
        </CardHeader>
        <CardContent>
          {students.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Élève</th>
                    <th className="text-center py-3 px-2 font-medium text-muted-foreground">DS1</th>
                    <th className="text-center py-3 px-2 font-medium text-muted-foreground">DS2</th>
                    <th className="text-center py-3 px-2 font-medium text-muted-foreground">DS3</th>
                    <th className="text-center py-3 px-2 font-medium text-muted-foreground">DS4</th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">Moyenne</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={index} className="border-b last:border-0 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4 font-medium text-foreground">{student.name}</td>
                      {student.grades.map((grade, i) => (
                        <td key={i} className="text-center py-3 px-2">
                          <Badge variant="secondary" className={getGradeColor(grade)}>
                            {grade}/20
                          </Badge>
                        </td>
                      ))}
                      <td className="text-center py-3 px-4">
                        <Badge className={getGradeColor(student.average)}>
                          {student.average.toFixed(2)}/20
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              Aucune donnée disponible pour cette classe
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
