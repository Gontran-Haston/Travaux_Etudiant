import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const weekDays = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

const schedule = {
  'Lundi': [
    { time: '08:00 - 09:00', subject: 'Mathématiques', class: '3ème A', room: '201' },
    { time: '09:00 - 10:00', subject: 'Mathématiques', class: '3ème A', room: '201' },
    { time: '10:15 - 11:15', subject: 'Mathématiques', class: '4ème B', room: '105' },
    { time: '14:00 - 15:00', subject: 'Mathématiques', class: '5ème C', room: '201' },
  ],
  'Mardi': [
    { time: '08:00 - 09:00', subject: 'Mathématiques', class: '5ème A', room: '203' },
    { time: '10:15 - 11:15', subject: 'Mathématiques', class: '3ème B', room: '201' },
    { time: '11:15 - 12:15', subject: 'Mathématiques', class: '3ème B', room: '201' },
  ],
  'Mercredi': [
    { time: '08:00 - 09:00', subject: 'Mathématiques', class: '4ème A', room: '105' },
    { time: '09:00 - 10:00', subject: 'Mathématiques', class: '4ème A', room: '105' },
  ],
  'Jeudi': [
    { time: '08:00 - 09:00', subject: 'Mathématiques', class: '3ème A', room: '201' },
    { time: '10:15 - 11:15', subject: 'Mathématiques', class: '5ème B', room: '203' },
    { time: '14:00 - 15:00', subject: 'Mathématiques', class: '4ème C', room: '105' },
    { time: '15:00 - 16:00', subject: 'Mathématiques', class: '4ème C', room: '105' },
  ],
  'Vendredi': [
    { time: '08:00 - 09:00', subject: 'Mathématiques', class: '5ème C', room: '201' },
    { time: '09:00 - 10:00', subject: 'Mathématiques', class: '5ème C', room: '201' },
    { time: '10:15 - 11:15', subject: 'Réunion pédagogique', class: '-', room: 'Salle des profs' },
  ],
};

export default function TeacherSchedule() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Emploi du temps</h1>
        <p className="text-muted-foreground mt-1">Votre planning hebdomadaire</p>
      </div>

      <div className="grid gap-4">
        {weekDays.map((day) => (
          <Card key={day}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{day}</CardTitle>
              <CardDescription>
                {schedule[day as keyof typeof schedule]?.length || 0} cours
              </CardDescription>
            </CardHeader>
            <CardContent>
              {schedule[day as keyof typeof schedule]?.length > 0 ? (
                <div className="space-y-2">
                  {schedule[day as keyof typeof schedule].map((slot, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <div className="text-sm font-mono font-medium text-primary min-w-[120px]">
                        {slot.time}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{slot.subject}</p>
                        <p className="text-sm text-muted-foreground">
                          {slot.class !== '-' && `Classe: ${slot.class} • `}Salle: {slot.room}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">Aucun cours prévu</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
