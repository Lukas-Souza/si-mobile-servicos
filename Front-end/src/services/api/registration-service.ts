import { apiRequest } from "./api-client";
import type { UserRole } from "./types";

export type RegistrationRole = UserRole;

export type RegistrationInput = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

export const registrationService = {
  register: async (input: RegistrationInput) => {
    const response = await apiRequest<{ user: unknown }>("/auth/signup", {
      method: "POST",
      body: JSON.stringify(input),
      requiresAuth: false,
    });
    if (typeof response?.user !== "object" || response.user === null) {
      throw new Error(
        "A resposta de cadastro da API não corresponde ao contrato.",
      );
    }
    return response.user;
  },
};
