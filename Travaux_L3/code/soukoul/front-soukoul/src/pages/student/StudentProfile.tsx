import { useUserRole } from '@/contexts/UserRoleContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Mail, GraduationCap, User, Calendar, Users, MapPin } from 'lucide-react';

export default function StudentProfile() {
  const { profile } = useUserRole();

  if (!profile) return null;

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mon Profil</h1>
        <p className="text-muted-foreground mt-1">Informations personnelles</p>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-accent/20">
              <AvatarFallback className="text-2xl bg-accent text-accent-foreground">
                {getInitials(profile.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">{profile.name}</CardTitle>
              <CardDescription className="text-base mt-1">
                Élève
              </CardDescription>
              <Badge className="mt-2 bg-accent text-accent-foreground">
                {profile.class}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="h-5 w-5 text-accent" />
              Informations générales
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">{profile.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Date de naissance</p>
                <p className="font-medium text-foreground">15 Mars 2010</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Adresse</p>
                <p className="font-medium text-foreground">12 Rue des Écoles, 75001 Paris</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-accent" />
              Informations scolaires
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Classe</p>
                <p className="font-medium text-foreground">{profile.class}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Numéro d'élève</p>
                <p className="font-medium text-foreground">{profile.studentId}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Année scolaire</p>
                <p className="font-medium text-foreground">2024-2025</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Responsables légaux</CardTitle>
          <CardDescription>Contacts d'urgence</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 rounded-lg bg-secondary/50">
              <p className="font-medium text-foreground">Jean Martin</p>
              <p className="text-sm text-muted-foreground">Père</p>
              <p className="text-sm text-muted-foreground mt-2">+33 6 12 34 56 78</p>
              <p className="text-sm text-muted-foreground">jean.martin@email.com</p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50">
              <p className="font-medium text-foreground">Sophie Martin</p>
              <p className="text-sm text-muted-foreground">Mère</p>
              <p className="text-sm text-muted-foreground mt-2">+33 6 98 76 54 32</p>
              <p className="text-sm text-muted-foreground">sophie.martin@email.com</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
