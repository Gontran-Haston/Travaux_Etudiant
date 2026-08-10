import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserRole, validateEmail, validatePassword } from '@/contexts/UserRoleContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useUserRole();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginEmailError, setLoginEmailError] = useState('');
  const [loginPasswordError, setLoginPasswordError] = useState('');

  // Register state
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerEmailError, setRegisterEmailError] = useState('');
  const [registerPasswordError, setRegisterPasswordError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginEmailError('');
    setLoginPasswordError('');

    // Validation
    if (!validateEmail(loginEmail)) {
      setLoginEmailError('Email invalide (format: text@domain.com)');
      return;
    }
    if (!validatePassword(loginPassword)) {
      setLoginPasswordError('Mot de passe invalide (min. 4 lettres + 2 chiffres)');
      return;
    }

    setLoading(true);

    try {
      const result = await login(loginEmail, loginPassword);
      
      if (result.success) {
        toast({
          title: 'Connexion réussie',
          description: 'Bienvenue sur votre espace',
        });
        // Navigation handled by App.tsx based on role
      } else {
        toast({
          title: 'Erreur de connexion',
          description: result.error,
          variant: 'destructive',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterEmailError('');
    setRegisterPasswordError('');

    // Validation
    if (!validateEmail(registerEmail)) {
      setRegisterEmailError('Email invalide (format: text@domain.com)');
      return;
    }
    if (!validatePassword(registerPassword)) {
      setRegisterPasswordError('Mot de passe invalide (min. 4 lettres + 2 chiffres)');
      return;
    }

    setLoading(true);

    try {
      const result = await register(registerEmail, registerPassword);
      
      if (result.success) {
        toast({
          title: 'Inscription réussie',
          description: 'Votre compte a été créé avec succès',
        });
        // Navigation handled by App.tsx based on role
      } else {
        toast({
          title: 'Erreur d\'inscription',
          description: result.error,
          variant: 'destructive',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4">
            <GraduationCap className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            École Secondaire
          </h1>
          <p className="text-muted-foreground">
            Système de gestion scolaire
          </p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Connexion</TabsTrigger>
            <TabsTrigger value="register">Inscription</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Se connecter</CardTitle>
                <CardDescription>
                  Entrez votre email et mot de passe
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="exemple@domaine.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                    {loginEmailError && <p className="text-sm text-red-500">{loginEmailError}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Mot de passe</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="Min. 4 lettres + 2 chiffres"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                    {loginPasswordError && <p className="text-sm text-red-500">{loginPasswordError}</p>}
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Connexion...
                      </>
                    ) : (
                      'Se connecter'
                    )}
                  </Button>
                </form>
                <div className="mt-4 p-3 bg-muted rounded-lg text-sm text-muted-foreground">
                  <p className="font-medium mb-1">Comptes de test:</p>
                  <p>Enseignant: marie.dupont@etablissement.edu / Password123!</p>
                  <p>Élève: lucas.martin@etablissement.edu / Password123!</p>
                  <p>Admin: pierre.admin@etablissement.edu / Password123!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>S'inscrire</CardTitle>
                <CardDescription>
                  Créez un nouveau compte
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="exemple@domaine.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      required
                    />
                    {registerEmailError && <p className="text-sm text-red-500">{registerEmailError}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">Mot de passe</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="Min. 4 lettres + 2 chiffres"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      required
                    />
                    {registerPasswordError && <p className="text-sm text-red-500">{registerPasswordError}</p>}
                    <p className="text-xs text-muted-foreground mt-1">
                      Votre mot de passe doit contenir au minimum 4 lettres et 2 chiffres
                    </p>
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Inscription...
                      </>
                    ) : (
                      'S\'inscrire'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
