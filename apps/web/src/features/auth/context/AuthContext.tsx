import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { authService } from "../services/authService";

import type {
  AuthContextValue,
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
} from "../types/auth.types";

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore authentication when application starts.
  const initializeAuth = useCallback(async () => {
    try {
      const currentUser = await authService.getCurrentUser();

      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void initializeAuth();
  }, [initializeAuth]);

  // Login
  const login = async (data: LoginCredentials): Promise<void> => {
    const authenticatedUser = await authService.login(data);

    setUser(authenticatedUser);
  };

  // Register
  const register = async (
    data: RegisterCredentials
  ): Promise<void> => {
    const authenticatedUser = await authService.register(data);

    setUser(authenticatedUser);
  };

  // Logout
  const logout = async (): Promise<void> => {
    await authService.logout();

    setUser(null);
  };

  const value: AuthContextValue = {
    user,
    isAuthenticated: user !== null,
    isLoading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
