import React, { createContext, useContext, useState, useEffect } from 'react';

type UserRole = 'user' | 'admin' | 'doctor' | null;

interface AuthContextType {
  isAuthenticated: boolean;
  role: UserRole;
  signIn: (role: UserRole) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<UserRole>(null);
  const [isReady, setIsReady] = useState(false);
  
  // Load initial state from localStorage
  useEffect(() => {
    const storedAuth = localStorage.getItem('vetcare_auth');
    const storedRole = localStorage.getItem('vetcare_role');
    if (storedAuth === 'true' && storedRole) {
      setIsAuthenticated(true);
      setRole(storedRole as UserRole);
    }
    setIsReady(true);
  }, []);

  const signIn = (newRole: UserRole) => {
    setIsAuthenticated(true);
    setRole(newRole);
    localStorage.setItem('vetcare_auth', 'true');
    localStorage.setItem('vetcare_role', newRole || 'user');
  };

  const signOut = () => {
    setIsAuthenticated(false);
    setRole(null);
    localStorage.removeItem('vetcare_auth');
    localStorage.removeItem('vetcare_role');
  };

  if (!isReady) return null;

  return (
    <AuthContext.Provider value={{ isAuthenticated, role, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
