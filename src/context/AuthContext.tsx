import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  adminEmail: string;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  useEffect(() => {
    const logged = localStorage.getItem('bd_admin_logged') === 'true';
    const email = localStorage.getItem('bd_admin_email') || '';
    setIsLoggedIn(logged);
    setAdminEmail(email);
  }, []);

  const login = (email: string, pass: string) => {
    if (email === 'admin@bdkutnahora.cz' && pass === 'admin123') {
      localStorage.setItem('bd_admin_logged', 'true');
      localStorage.setItem('bd_admin_email', email);
      setIsLoggedIn(true);
      setAdminEmail(email);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('bd_admin_logged');
    localStorage.removeItem('bd_admin_email');
    setIsLoggedIn(false);
    setAdminEmail('');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, adminEmail, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
