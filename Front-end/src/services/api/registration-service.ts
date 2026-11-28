import { apiRequest } from "./api-client";

export type RegistrationRole = "ATTENDANT" | "COURIER" | "EXTERNAL";

export type RegistrationInput = {
  name: string;
  email: string;
  phone: string;
  role: RegistrationRole;
  password?: string;
  carrierName?: string;
};

export const registrationService = {
  register: (input: RegistrationInput) =>
    apiRequest<void>("/auth/register", {
      method: "POST",
      body: JSON.stringify(input),
      requiresAuth: false,
    }),
};
