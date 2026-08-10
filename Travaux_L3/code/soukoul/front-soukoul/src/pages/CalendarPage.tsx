import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { useUserRole } from '@/contexts/UserRoleContext';
import { BookOpen, Users, AlertCircle, Calendar as CalendarIcon } from 'lucide-react';

interface Event {
  date: string;
  title: string;
  type: 'homework' | 'exam' | 'meeting' | 'vacation';
  description?: string;
}

const events: Event[] = [
  { date: '2024-11-20', title: 'Devoir de mathématiques', type: 'homework' },
  { date: '2024-11-22', title: 'Contrôle de français', type: 'exam' },
  { date: '2024-11-25', title: 'Réunion parents-professeurs', type: 'meeting' },
  { date: '2024-11-28', title: 'Exposé histoire', type: 'homework' },
  { date: '2024-12-01', title: 'Examen de physique', type: 'exam' },
  { date: '2024-12-21', title: 'Début des vacances d\'hiver', type: 'vacation' },
];

const getEventColor = (type: string) => {
  switch (type) {
    case 'homework':
      return 'bg-info/10 text-info border-info/20';
    case 'exam':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    case 'meeting':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'vacation':
      return 'bg-success/10 text-success border-success/20';
    default:
      return 'bg-secondary';
  }
};

const getEventIcon = (type: string) => {
  switch (type) {
    case 'homework':
      return <BookOpen className="h-4 w-4" />;
    case 'exam':
      return <AlertCircle className="h-4 w-4" />;
    case 'meeting':
      return <Users className="h-4 w-4" />;
    case 'vacation':
      return <CalendarIcon className="h-4 w-4" />;
    default:
      return null;
  }
};

const getEventLabel = (type: string) => {
  switch (type) {
    case 'homework':
      return 'Devoir';
    case 'exam':
      return 'Contrôle';
    case 'meeting':
      return 'Réunion';
    case 'vacation':
      return 'Vacances';
    default:
      return '';
  }
};

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const { role } = useUserRole();

  const selectedDateString = selectedDate?.toISOString().split('T')[0];
  const eventsForSelectedDate = events.filter(e => e.date === selectedDateString);

  const hasEventOnDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.some(e => e.date === dateString);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Calendrier</h1>
        <p className="text-muted-foreground mt-1">
          Vue d'ensemble des événements et échéances
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,400px]">
        <Card>
          <CardHeader>
            <CardTitle>Calendrier</CardTitle>
            <CardDescription>Sélectionnez une date pour voir les événements</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              modifiers={{
                hasEvent: (date) => hasEventOnDate(date),
              }}
              modifiersStyles={{
                hasEvent: {
                  fontWeight: 'bold',
                  textDecoration: 'underline',
                  color: 'hsl(var(--primary))',
                },
              }}
            />
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                {selectedDate?.toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </CardTitle>
              <CardDescription>
                {eventsForSelectedDate.length > 0
                  ? `${eventsForSelectedDate.length} événement${eventsForSelectedDate.length > 1 ? 's' : ''}`
                  : 'Aucun événement'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {eventsForSelectedDate.length > 0 ? (
                <div className="space-y-3">
                  {eventsForSelectedDate.map((event, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg border bg-card"
                    >
                      <div className={`p-2 rounded-md ${getEventColor(event.type)}`}>
                        {getEventIcon(event.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-foreground">{event.title}</p>
                          <Badge variant="outline" className={getEventColor(event.type)}>
                            {getEventLabel(event.type)}
                          </Badge>
                        </div>
                        {event.description && (
                          <p className="text-sm text-muted-foreground">{event.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  Aucun événement ce jour
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Événements à venir</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {events.slice(0, 5).map((event, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 rounded-md hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded ${getEventColor(event.type)}`}>
                        {getEventIcon(event.type)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.date).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
