import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, Calendar, AlertCircle, Info, CheckCircle, BookOpen } from 'lucide-react';
import { useUserRole } from '@/contexts/UserRoleContext';

const notifications = [
  {
    id: 1,
    type: 'homework',
    title: 'Nouveau devoir : Exercices chapitre 5',
    message: 'Mme. Dupont a ajouté un nouveau devoir de mathématiques à rendre pour le 20 novembre.',
    date: '2024-11-16',
    read: false,
    roles: ['student'],
  },
  {
    id: 2,
    type: 'homework',
    title: 'Nouveau devoir : Dissertation',
    message: 'M. Leroy a ajouté un nouveau devoir de français à rendre pour le 22 novembre.',
    date: '2024-11-15',
    read: false,
    roles: ['student'],
  },
  {
    id: 3,
    type: 'info',
    title: 'Réunion pédagogique',
    message: 'Réunion pédagogique prévue le vendredi 22 novembre à 10h15 en salle des professeurs.',
    date: '2024-11-15',
    read: false,
    roles: ['teacher', 'student'],
  },
  {
    id: 2,
    type: 'warning',
    title: 'Modification d\'emploi du temps',
    message: 'Le cours de mathématiques du lundi 18 novembre est reporté au mardi 19 novembre à 14h.',
    date: '2024-11-14',
    read: false,
    roles: ['student'],
  },
  {
    id: 3,
    type: 'success',
    title: 'Sortie scolaire validée',
    message: 'La sortie au musée des sciences prévue le 5 décembre est confirmée.',
    date: '2024-11-13',
    read: true,
    roles: ['teacher', 'student'],
  },
  {
    id: 4,
    type: 'alert',
    title: 'Conseil de classe',
    message: 'Les conseils de classe du 1er trimestre auront lieu du 2 au 6 décembre.',
    date: '2024-11-12',
    read: true,
    roles: ['teacher'],
  },
  {
    id: 5,
    type: 'info',
    title: 'Vacances scolaires',
    message: 'Les vacances d\'hiver débuteront le samedi 21 décembre. Reprise des cours le lundi 6 janvier.',
    date: '2024-11-10',
    read: true,
    roles: ['teacher', 'student'],
  },
  {
    id: 6,
    type: 'success',
    title: 'Nouveau matériel pédagogique',
    message: 'Le laboratoire de sciences a été équipé de nouveaux microscopes numériques.',
    date: '2024-11-08',
    read: true,
    roles: ['teacher'],
  },
  {
    id: 7,
    type: 'warning',
    title: 'Absence d\'enseignant',
    message: 'Mme. Petit sera absente le 20 novembre. Le cours de physique est remplacé par une étude.',
    date: '2024-11-07',
    read: true,
    roles: ['student'],
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'homework':
      return <BookOpen className="h-5 w-5 text-info" />;
    case 'warning':
      return <AlertCircle className="h-5 w-5 text-warning" />;
    case 'alert':
      return <Calendar className="h-5 w-5 text-destructive" />;
    case 'success':
      return <CheckCircle className="h-5 w-5 text-success" />;
    default:
      return <Info className="h-5 w-5 text-info" />;
  }
};

const getBadgeVariant = (type: string) => {
  switch (type) {
    case 'homework':
      return 'default';
    case 'warning':
      return 'default';
    case 'alert':
      return 'destructive';
    case 'success':
      return 'default';
    default:
      return 'secondary';
  }
};

export default function Notifications() {
  const { role } = useUserRole();

  const filteredNotifications = notifications.filter(
    (notif) => notif.roles.includes(role as string)
  );

  const unreadCount = filteredNotifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-1">
            Annonces et informations importantes
          </p>
        </div>
        {unreadCount > 0 && (
          <Badge className="bg-destructive text-destructive-foreground">
            {unreadCount} non lu{unreadCount > 1 ? 's' : ''}
          </Badge>
        )}
      </div>

      <div className="grid gap-4">
        {filteredNotifications.map((notification) => (
          <Card
            key={notification.id}
            className={`transition-all hover:shadow-medium ${
              !notification.read ? 'border-l-4 border-l-primary bg-primary/5' : ''
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-0.5">{getIcon(notification.type)}</div>
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {notification.title}
                      {!notification.read && (
                        <span className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {new Date(notification.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant={getBadgeVariant(notification.type)}>
                  {notification.type === 'homework' && 'Devoir'}
                  {notification.type === 'warning' && 'Important'}
                  {notification.type === 'alert' && 'Urgent'}
                  {notification.type === 'success' && 'Validé'}
                  {notification.type === 'info' && 'Info'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{notification.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredNotifications.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Aucune notification pour le moment</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
