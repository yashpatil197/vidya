import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('vidya_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const signup = (userData) => {
    const users = JSON.parse(localStorage.getItem('vidya_users') || '[]');
    const existing = users.find(u => u.email === userData.email);
    if (existing) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      studentClass: userData.studentClass,
      language: userData.language || 'English',
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('vidya_users', JSON.stringify(users));
    const { password, ...safeUser } = newUser;
    setUser(safeUser);
    localStorage.setItem('vidya_user', JSON.stringify(safeUser));
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('vidya_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) {
      return { success: false, error: 'Invalid email or password.' };
    }
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem('vidya_user', JSON.stringify(safeUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vidya_user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('vidya_user', JSON.stringify(updatedUser));
    // Also update in users list
    const users = JSON.parse(localStorage.getItem('vidya_users') || '[]');
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...updates };
      localStorage.setItem('vidya_users', JSON.stringify(users));
    }
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
