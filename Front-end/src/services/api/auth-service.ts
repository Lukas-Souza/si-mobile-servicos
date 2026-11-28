import { apiRequest } from "./api-client";
import type { ApiUser, UserRole } from "./types";

type LoginResponse = {
  token: string;
  user: ApiUser;
};

function isApiUser(value: unknown): value is ApiUser {
  if (typeof value !== "object" || value === null) return false;

  const user = value as Record<string, unknown>;
  const roles: UserRole[] = ["ADMIN", "ATTENDANT", "COURIER"];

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

    if (
      typeof response !== "object" ||
      response === null ||
      typeof (response as Record<string, unknown>).token !== "string" ||
      !isApiUser((response as Record<string, unknown>).user)
    ) {
      throw new Error(
        "A resposta de login da API não corresponde ao contrato esperado.",
      );
    }

    return response as LoginResponse;
  },

  async currentUser(): Promise<ApiUser> {
    const response = await apiRequest<unknown>("/auth/me");
    if (!isApiUser(response)) {
      throw new Error(
        "A resposta de usuário da API não corresponde ao contrato esperado.",
      );
    }

    return response;
  },
};
