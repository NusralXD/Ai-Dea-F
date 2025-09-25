import React, { createContext, useContext } from 'react';
import { User } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MOCK_USERS } from '../constants';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('currentUser', null);
  const [users, setUsers] = useLocalStorage<User[]>('users', MOCK_USERS);

  const login = (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
            if (user) {
              const { password, ...userToStore } = user; // Don't store password in state
              setCurrentUser(userToStore);
              resolve(userToStore);
            } else {
              reject(new Error("Invalid credentials"));
            }
        }, 500);
    });
  };
  
  const register = (name: string, email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (existingUser) {
                reject(new Error("User with this email already exists"));
                return;
            }

            const newUser: User = {
                id: crypto.randomUUID(),
                name,
                email,
                password,
                role: 'user'
            };

            setUsers(prevUsers => [...prevUsers, newUser]);
            
            const { password: pw, ...userToStore } = newUser;
            setCurrentUser(userToStore);
            resolve(userToStore);
        }, 500);
    });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};