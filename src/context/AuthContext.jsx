import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  OFFICIAL: 'official',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (role, name) => setUser({ role, name });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
