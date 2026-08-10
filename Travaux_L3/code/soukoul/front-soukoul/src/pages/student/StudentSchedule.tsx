import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const weekDays = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

const schedule = {
  'Lundi': [
    { time: '08:00 - 09:00', subject: 'Mathématiques', teacher: 'Mme. Dupont', room: '201' },
    { time: '09:00 - 10:00', subject: 'Mathématiques', teacher: 'Mme. Dupont', room: '201' },
    { time: '10:15 - 11:15', subject: 'Français', teacher: 'M. Leroy', room: '105' },
    { time: '11:15 - 12:15', subject: 'Histoire-Géo', teacher: 'M. Bernard', room: '302' },
    { time: '14:00 - 15:00', subject: 'Anglais', teacher: 'Mme. Smith', room: '108' },
    { time: '15:00 - 16:00', subject: 'EPS', teacher: 'M. Garcia', room: 'Gymnase' },
  ],
  'Mardi': [
    { time: '08:00 - 09:00', subject: 'SVT', teacher: 'M. Martin', room: 'Labo 2' },
    { time: '09:00 - 10:00', subject: 'SVT', teacher: 'M. Martin', room: 'Labo 2' },
    { time: '10:15 - 11:15', subject: 'Physique-Chimie', teacher: 'Mme. Petit', room: 'Labo 1' },
    { time: '14:00 - 15:00', subject: 'Français', teacher: 'M. Leroy', room: '105' },
    { time: '15:00 - 16:00', subject: 'Musique', teacher: 'M. Roux', room: 'Salle musique' },
  ],
  'Mercredi': [
    { time: '08:00 - 09:00', subject: 'Anglais', teacher: 'Mme. Smith', room: '108' },
    { time: '09:00 - 10:00', subject: 'Technologie', teacher: 'M. Dubois', room: '401' },
    { time: '10:15 - 11:15', subject: 'Arts plastiques', teacher: 'Mme. Moreau', room: '203' },
  ],
  'Jeudi': [
    { time: '08:00 - 09:00', subject: 'Histoire-Géo', teacher: 'M. Bernard', room: '302' },
    { time: '09:00 - 10:00', subject: 'Mathématiques', teacher: 'Mme. Dupont', room: '201' },
    { time: '10:15 - 11:15', subject: 'Français', teacher: 'M. Leroy', room: '105' },
    { time: '11:15 - 12:15', subject: 'Français', teacher: 'M. Leroy', room: '105' },
    { time: '14:00 - 15:00', subject: 'Physique-Chimie', teacher: 'Mme. Petit', room: 'Labo 1' },
    { time: '15:00 - 16:00', subject: 'EPS', teacher: 'M. Garcia', room: 'Gymnase' },
  ],
  'Vendredi': [
    { time: '08:00 - 09:00', subject: 'Mathématiques', teacher: 'Mme. Dupont', room: '201' },
    { time: '09:00 - 10:00', subject: 'Espagnol', teacher: 'Mme. Rodriguez', room: '110' },
    { time: '10:15 - 11:15', subject: 'Anglais', teacher: 'Mme. Smith', room: '108' },
    { time: '14:00 - 15:00', subject: 'SVT', teacher: 'M. Martin', room: 'Labo 2' },
  ],
};

export default function StudentSchedule() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Emploi du temps</h1>
        <p className="text-muted-foreground mt-1">Votre planning hebdomadaire - Classe 3ème A</p>
      </div>

      <div className="grid gap-4">
        {weekDays.map((day) => (
          <Card key={day}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{day}</CardTitle>
              <CardDescription>
                {schedule[day as keyof typeof schedule]?.length || 0} heures de cours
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
                      <div className="text-sm font-mono font-medium text-accent min-w-[120px]">
                        {slot.time}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{slot.subject}</p>
                        <p className="text-sm text-muted-foreground">
                          {slot.teacher} • Salle {slot.room}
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
