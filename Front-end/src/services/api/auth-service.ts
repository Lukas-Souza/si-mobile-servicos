import { apiRequest } from "./api-client";
import type { ApiUser, UserRole } from "./types";

export type LoginResponse = {
  accessToken: string;
  tokenType: "Bearer";
  expiresAt: string;
  user: ApiUser;
};

function isApiUser(value: unknown): value is ApiUser {
  if (typeof value !== "object" || value === null) return false;

  const user = value as Record<string, unknown>;
  const roles: UserRole[] = ["ATTENDANT", "COURIER"];

  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    roles.includes(user.role as UserRole) &&
    typeof user.active === "boolean"
  );
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await apiRequest<unknown>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      requiresAuth: false,
    });

    if (typeof response !== "object" || response === null) {
      throw new Error(
        "A resposta de login da API não corresponde ao contrato.",
      );
    }

    const data = response as Record<string, unknown>;
    if (
      typeof data.accessToken !== "string" ||
      data.tokenType !== "Bearer" ||
      typeof data.expiresAt !== "string" ||
      !isApiUser(data.user)
    ) {
      throw new Error(
        "A resposta de login da API não corresponde ao contrato.",
      );
    }

    return data as LoginResponse;
  },

  async currentUser(): Promise<ApiUser> {
    const response = await apiRequest<{ user: unknown }>("/users/me");
    if (!isApiUser(response?.user)) {
      throw new Error(
        "A resposta de usuário da API não corresponde ao contrato.",
      );
    }

    return response.user;
  },

  async updateCurrentUser(input: {
    name?: string;
    email?: string;
    password?: string;
  }): Promise<ApiUser> {
    const response = await apiRequest<{ user: unknown }>("/users/me", {
      method: "PATCH",
      body: JSON.stringify(input),
    });
    if (!isApiUser(response?.user)) {
      throw new Error(
        "A resposta de usuário da API não corresponde ao contrato.",
      );
    }

    return response.user;
  },

  logout: () => apiRequest<null>("/auth/logout", { method: "POST" }),
};
