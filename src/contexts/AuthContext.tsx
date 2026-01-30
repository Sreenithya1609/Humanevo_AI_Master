"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  profileImage?: string; // added profileImage
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User & { password?: string }>) => Promise<void>;
  deleteAccount: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('auth_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const usersData = localStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];
      const foundUser = users.find((u: any) => u.email === email && u.password === password);

      if (foundUser) {
        const userSession: User = {
          id: foundUser.id,
          email: foundUser.email,
          name: foundUser.name,
          profileImage: foundUser.profileImage,
          createdAt: foundUser.createdAt,
        };
        setUser(userSession);
        localStorage.setItem('auth_user', JSON.stringify(userSession));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      const usersData = localStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];

      if (users.some((u: any) => u.email === email)) return false;

      const newUser = {
        id: `user_${Date.now()}`,
        email,
        password,
        name,
        profileImage: '',
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      const userSession: User = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        profileImage: newUser.profileImage,
        createdAt: newUser.createdAt,
      };

      setUser(userSession);
      localStorage.setItem('auth_user', JSON.stringify(userSession));
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  const updateProfile = async (data: Partial<User & { password?: string }>) => {
    if (!user) return;

    const usersData = localStorage.getItem('users');
    const users = usersData ? JSON.parse(usersData) : [];

    const updatedUsers = users.map((u: any) => {
      if (u.id === user.id) {
        return { ...u, ...data };
      }
      return u;
    });

    localStorage.setItem('users', JSON.stringify(updatedUsers));

    const updatedUser: User = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
  };

  const deleteAccount = async () => {
    if (!user) return;

    const usersData = localStorage.getItem('users');
    const users = usersData ? JSON.parse(usersData) : [];

    const remainingUsers = users.filter((u: any) => u.id !== user.id);
    localStorage.setItem('users', JSON.stringify(remainingUsers));

    setUser(null);
    localStorage.removeItem('auth_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile,
        deleteAccount,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
