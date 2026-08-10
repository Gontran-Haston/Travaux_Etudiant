import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type UserRole = 'teacher' | 'student' | 'admin' | null;

// Regex validators
export const EMAIL_REGEX = /^[^\@\s]+@[^\@\s]+\.[^\@\s]+$/;
export const PASSWORD_REGEX = /^(?=(?:[^a-zA-Z]*[a-zA-Z]){4})(?=(?:[^0-9]*[0-9]){2})/;

// Validation functions
export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validatePassword(password: string): boolean {
  return PASSWORD_REGEX.test(password);
}

interface UserProfile {
  id: number;
  email: string;
  name?: string;
  role?: UserRole;
  matricule?: string;
  avatar?: string;
  // Specifique au teacher
  subject?: string;
  department?: string;
  // Specifique au student
  class?: string;
  studentId?: string;
}

interface UserRoleContextType {
  role: UserRole;
  profile: UserProfile | null;
  token: string | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const UserRoleContext = createContext<UserRoleContextType | undefined>(undefined);

// Mock cache - populated initially and updated when backend responses arrive
const mockUsers: Record<string, { password?: string; profile: UserProfile }> = {
  'marie.dupont@etablissement.edu': {
    password: 'Password123!',
    profile: {
      id: 1,
      email: 'marie.dupont@etablissement.edu',
      name: 'Marie Dupont',
      role: 'teacher',
      matricule: 'ENS-2024-001',
      subject: 'Mathématiques',
      department: 'Sciences',
    }
  },
  'lucas.martin@etablissement.edu': {
    password: 'Password123!',
    profile: {
      id: 2,
      email: 'lucas.martin@etablissement.edu',
      name: 'Lucas Martin',
      role: 'student',
      matricule: 'STU-2024-0042',
      class: '3ème A',
      studentId: 'STU-2024-0042',
    }
  },
  'pierre.admin@etablissement.edu': {
    password: 'Password123!',
    profile: {
      id: 3,
      email: 'pierre.admin@etablissement.edu',
      name: 'Pierre Admin',
      role: 'admin',
      matricule: 'ADM-2024-001',
    }
  }
};

// API helper
const API_BASE = import.meta.env.VITE_API_BASE || '';

function buildHeaders(token?: string) {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) h['Authorization'] = `Bearer ${token}`;
  return h;
}

// Fallback mock JWT generator used only if backend doesn't return a token
const generateMockJWT = (email: string, id: number): string => {
  try {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({ sub: id.toString(), email, iat: Math.floor(Date.now() / 1000) }));
    const signature = btoa('mock_signature');
    return `${header}.${payload}.${signature}`;
  } catch {
    return `mock.${id}.${email}`;
  }
};

export function UserRoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    const savedToken = localStorage.getItem('jwt');
    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);
      setProfile(parsedProfile);
      setRole(parsedProfile.role);
    }
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (!validateEmail(email)) return { success: false, error: 'Email invalide' };
    if (!validatePassword(password)) return { success: false, error: 'Mot de passe invalide (min. 4 lettres + 2 chiffres)' };

    const emailLower = email.trim().toLowerCase();

    // Try backend first if configured
    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: 'POST',
          headers: buildHeaders(),
          body: JSON.stringify({ email: emailLower, password })
        });

        if (!res.ok) {
          const errText = await res.text();
          return { success: false, error: `Erreur login: ${res.status} ${errText}` };
        }

        const body = await res.json();
        const accessToken = body.access_token || body.accessToken || null;

        // If backend returns token, fetch profile via /me
        if (accessToken) {
          const meRes = await fetch(`${API_BASE}/api/auth/me`, {
            method: 'GET',
            headers: buildHeaders(accessToken)
          });

          if (meRes.ok) {
            const profileFromServer: UserProfile = await meRes.json();
            setProfile(profileFromServer);
            setRole(profileFromServer.role ?? null);
            setToken(accessToken);
            localStorage.setItem('userProfile', JSON.stringify(profileFromServer));
            localStorage.setItem('jwt', accessToken);
            mockUsers[emailLower] = { password, profile: profileFromServer };
            return { success: true };
          } else {
            const txt = await meRes.text();
            return { success: false, error: `Impossible de récupérer le profil: ${meRes.status} ${txt}` };
          }
        }

        // If backend returns profile directly, accept it
        if (body && (body.id || body.email)) {
          const profileFromServer: UserProfile = body;
          const tokenToUse = body.access_token || generateMockJWT(emailLower, profileFromServer.id || Date.now());
          setProfile(profileFromServer);
          setRole(profileFromServer.role ?? null);
          setToken(tokenToUse);
          localStorage.setItem('userProfile', JSON.stringify(profileFromServer));
          localStorage.setItem('jwt', tokenToUse);
          mockUsers[emailLower] = { password, profile: profileFromServer };
          return { success: true };
        }

        return { success: false, error: 'Réponse inattendue du serveur' };
      } catch (err: any) {
        console.warn('Login backend failed, falling back to mock:', err.message || err);
      }
    }

    // Fallback to local mock
    const user = mockUsers[emailLower];
    if (!user) return { success: false, error: 'Email introuvable (mode mock)' };
    if (user.password !== password) return { success: false, error: 'Mot de passe incorrect (mode mock)' };

    const accessToken = generateMockJWT(emailLower, user.profile.id);
    setProfile(user.profile);
    setRole(user.profile.role);
    setToken(accessToken);
    localStorage.setItem('userProfile', JSON.stringify(user.profile));
    localStorage.setItem('jwt', accessToken);
    return { success: true };
  };

  const register = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (!validateEmail(email)) return { success: false, error: 'Email invalide' };
    if (!validatePassword(password)) return { success: false, error: 'Mot de passe invalide (min. 4 lettres + 2 chiffres)' };

    const emailLower = email.trim().toLowerCase();

    // Try backend register first
    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: 'POST',
          headers: buildHeaders(),
          body: JSON.stringify({ email: emailLower, password })
        });

        if (!res.ok) {
          const errText = await res.text();
          return { success: false, error: `Erreur register: ${res.status} ${errText}` };
        }

        const body = await res.json();

        // Backend might return the user or a token
        let profileFromServer: UserProfile | null = null;
        let accessToken: string | null = null;

        if (body.access_token) {
          accessToken = body.access_token;
          const meRes = await fetch(`${API_BASE}/api/auth/me`, { headers: buildHeaders(accessToken) });
          if (meRes.ok) {
            profileFromServer = await meRes.json();
          }
        } else if (body.id || body.email) {
          profileFromServer = body;
        }

        // If profile not provided, create a minimal one from email
        if (!profileFromServer) {
          const newId = Math.max(...Object.values(mockUsers).map(u => u.profile.id)) + 1;
          profileFromServer = { id: newId, email: emailLower };
          if (!accessToken) accessToken = generateMockJWT(emailLower, newId);
        }

        // Update cache and local state
        mockUsers[emailLower] = { password: password.trim(), profile: profileFromServer };
        setProfile(profileFromServer);
        setRole(profileFromServer.role ?? null);
        setToken(accessToken);
        localStorage.setItem('userProfile', JSON.stringify(profileFromServer));
        if (accessToken) localStorage.setItem('jwt', accessToken);

        return { success: true };
      } catch (err: any) {
        console.warn('Register backend failed, falling back to mock:', err.message || err);
      }
    }

    // Fallback mock register
    if (mockUsers[emailLower]) return { success: false, error: 'Cet email est déjà enregistré (mode mock)' };

    const maxId = Object.values(mockUsers).length ? Math.max(...Object.values(mockUsers).map(u => u.profile.id)) : 0;
    const newId = maxId + 1;
    const newProfile: UserProfile = { id: newId, email: emailLower };
    mockUsers[emailLower] = { password: password.trim(), profile: newProfile };
    const accessToken = generateMockJWT(emailLower, newId);
    setProfile(newProfile);
    setRole(null);
    setToken(accessToken);
    localStorage.setItem('userProfile', JSON.stringify(newProfile));
    localStorage.setItem('jwt', accessToken);
    return { success: true };
  };

  const logout = () => {
    setRole(null);
    setProfile(null);
    setToken(null);
    localStorage.removeItem('userProfile');
    localStorage.removeItem('jwt');
  };

  return (
    <UserRoleContext.Provider value={{ role, profile, token, login, register, logout, isAuthenticated: !!profile }}>
      {children}
    </UserRoleContext.Provider>
  );
}

export function useUserRole() {
  const context = useContext(UserRoleContext);
  if (context === undefined) {
    throw new Error('useUserRole doit etre utilise dans le provider UserRoleProvider');
  }
  return context;
}
