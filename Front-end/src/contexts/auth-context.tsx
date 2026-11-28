import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ApiError, getErrorMessage } from "@/src/services/api/api-error";
import { authService } from "@/src/services/api/auth-service";
import { setUnauthorizedHandler } from "@/src/services/api/api-client";
import { DATA_MODE } from "@/src/services/api/config";
import { tokenStorage } from "@/src/services/api/token-storage";
import type { ApiUser, UserRole } from "@/src/services/api/types";

type AuthContextValue = {
  user: ApiUser | null;
  isRestoringSession: boolean;
  isSigningIn: boolean;
  sessionError: string | null;
  login: (
    email: string,
    password: string,
    allowedRoles: UserRole[],
  ) => Promise<ApiUser>;
  logout: () => Promise<void>;
  updateProfile: (input: {
    name?: string;
    email?: string;
    password?: string;
  }) => Promise<ApiUser>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [isRestoringSession, setIsRestoringSession] = useState(
    DATA_MODE === "api",
  );
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      setSessionError("Sua sessão expirou. Entre novamente.");
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    if (DATA_MODE !== "api") return;

    let active = true;

    const restoreSession = async () => {
      try {
        const token = await tokenStorage.get();
        if (token) {
          const currentUser = await authService.currentUser();
          if (active) setUser(currentUser);
        }
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          try {
            await tokenStorage.remove();
          } catch (storageError) {
            if (active) setSessionError(getErrorMessage(storageError));
          }
        } else if (active) {
          setSessionError(getErrorMessage(error));
        }
      } finally {
        if (active) setIsRestoringSession(false);
      }
    };

    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string, allowedRoles: UserRole[]) => {
      if (DATA_MODE !== "api") {
        throw new Error(
          'Configure EXPO_PUBLIC_DATA_MODE="api" para autenticar pela API.',
        );
      }

      setIsSigningIn(true);
      setSessionError(null);
      try {
        const response = await authService.login(email, password);
        if (!allowedRoles.includes(response.user.role)) {
          throw new Error(
            "O perfil desta conta não corresponde à opção selecionada.",
          );
        }

        await tokenStorage.set(response.accessToken);
        setUser(response.user);
        return response.user;
      } finally {
        setIsSigningIn(false);
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    if (DATA_MODE === "api" && user) {
      await authService.logout();
    }
    await tokenStorage.remove();
    setUser(null);
    setSessionError(null);
  }, [user]);

  const updateProfile = useCallback(
    async (input: { name?: string; email?: string; password?: string }) => {
      const updatedUser = await authService.updateCurrentUser(input);
      if (input.password) {
        await tokenStorage.remove();
        setUser(null);
      } else {
        setUser(updatedUser);
      }
      return updatedUser;
    },
    [],
  );

  const value = useMemo(
    () => ({
      user,
      isRestoringSession,
      isSigningIn,
      sessionError,
      login,
      logout,
      updateProfile,
    }),
    [
      user,
      isRestoringSession,
      isSigningIn,
      sessionError,
      login,
      logout,
      updateProfile,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}
