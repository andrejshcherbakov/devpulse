'use client';

import { useRouter } from 'next/navigation';
import { createContext, type ReactNode, useContext, useState } from 'react';
import { type JSX } from 'react/jsx-runtime';

import { patchJson, postJson } from '@/shared/api/api-client';
import type { User } from '@/shared/types';

export interface UpdateProfileDto {
  displayName?: string;
  timezone?: string;
  hourlyRate?: number;
  currency?: string;
  openaiKey?: string | null;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => Promise<void>;
  updateProfile: (dto: UpdateProfileDto) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthContextProvider({ children }: { children: ReactNode }): JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const login = (userData: User) => setUser(userData);

  const logout = async () => {
    try {
      await postJson('/auth/logout', {});
    } finally {
      setUser(null);
      router.replace('/login');
    }
  };

  const updateProfile = async (dto: UpdateProfileDto) => {
    const updated = await patchJson<User, UpdateProfileDto>('/users/me', dto);
    setUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

interface AuthenticatedContextType {
  user: User;
  logout: () => Promise<void>;
  updateProfile: (dto: UpdateProfileDto) => Promise<void>;
}

const AuthenticatedContext = createContext<AuthenticatedContextType | undefined>(undefined);

export function AuthenticatedUserProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: User;
}): JSX.Element {
  const [user, setUser] = useState<User>(initialUser);
  const router = useRouter();

  const logout = async () => {
    try {
      await postJson('/auth/logout', {});
    } finally {
      router.replace('/login');
    }
  };

  const updateProfile = async (dto: UpdateProfileDto) => {
    const updated = await patchJson<User, UpdateProfileDto>('/users/me', dto);
    setUser(updated);
  };

  return (
    <AuthenticatedContext.Provider value={{ user, logout, updateProfile }}>
      <AuthContext.Provider
        value={{
          user,
          isAuthenticated: true,
          login: () => {},
          logout,
          updateProfile,
        }}
      >
        {children}
      </AuthContext.Provider>
    </AuthenticatedContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthContextProvider');
  }
  return context;
}

export function useRequireAuth(): AuthenticatedContextType {
  const context = useContext(AuthenticatedContext);
  if (!context) {
    throw new Error('useRequireAuth must be used within AuthenticatedUserProvider');
  }
  return context;
}
