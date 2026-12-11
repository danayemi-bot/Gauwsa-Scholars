import { createContext, useState, type ReactNode } from 'react';
import { createId } from '../lib/staticStore';

export interface User {
  id: string;
  name: string;
  username: string;
  role: 'STUDENT' | 'ADMIN';
}

interface AuthContextType {
  user: User | null;
  enterPortal: (name: string, username: string) => User;
  unlockAdmin: (passcode: string) => boolean;
  switchToStudent: () => void;
  clearStudent: () => void;
  isLoading: boolean;
}

const STORAGE_KEY = 'gauwsa_student_profile';
const ADMIN_PASSCODE = 'GAUWSA2026';

function saveStoredStudent(profile: User) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

function readStoredStudent(): User | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<User>;
    if (
      typeof parsed.id === 'string' &&
      parsed.id.trim().length >= 1 &&
      typeof parsed.name === 'string' &&
      parsed.name.trim().length >= 1 &&
      typeof parsed.username === 'string' &&
      parsed.username.trim().length >= 1
    ) {
      return {
        id: parsed.id,
        name: parsed.name.trim().slice(0, 100),
        username: parsed.username.trim().slice(0, 50),
        role: parsed.role === 'ADMIN' ? 'ADMIN' : 'STUDENT',
      };
    }
  } catch {
    return null;
  }
  return null;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredStudent());

  const enterPortal = (name: string, username: string): User => {
    const existing = readStoredStudent();
    const profile: User = {
      id: existing?.id || createId('stu'),
      name: name.trim().slice(0, 100),
      username: username.trim().replace(/^@+/, '').replace(/\s+/g, '_').slice(0, 50),
      role: 'STUDENT',
    };
    saveStoredStudent(profile);
    setUser(profile);
    return profile;
  };

  const unlockAdmin = (passcode: string): boolean => {
    if (passcode.trim().toUpperCase() !== ADMIN_PASSCODE) {
      return false;
    }
    setUser((prev) => {
      if (!prev) return prev;
      const updated: User = { ...prev, role: 'ADMIN' };
      saveStoredStudent(updated);
      return updated;
    });
    return true;
  };

  const switchToStudent = () => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated: User = { ...prev, role: 'STUDENT' };
      saveStoredStudent(updated);
      return updated;
    });
  };

  const clearStudent = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        enterPortal,
        unlockAdmin,
        switchToStudent,
        clearStudent,
        isLoading: false,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
