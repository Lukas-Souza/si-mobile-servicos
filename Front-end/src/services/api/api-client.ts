import { getApiBaseUrl } from "./config";
import { ApiError } from "./api-error";
import { tokenStorage } from "./token-storage";

type ApiRequestOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
  requiresAuth?: boolean;
};

let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

function getErrorDetails(response: unknown) {
  if (typeof response !== "object" || response === null) return {};
  const outer = response as Record<string, unknown>;
  const error =
    typeof outer.error === "object" && outer.error !== null
      ? (outer.error as Record<string, unknown>)
      : outer;
  const details = Array.isArray(error.details)
    ? error.details.flatMap((detail) => {
        if (typeof detail !== "object" || detail === null) return [];
        const value = detail as Record<string, unknown>;
        return typeof value.message === "string"
          ? [
              {
                field:
                  typeof value.field === "string" ? value.field : undefined,
                message: value.message,
              },
            ]
          : [];
      })
    : [];
  return {
    message:
      (typeof error.message === "string" && error.message) ||
      (typeof outer.message === "string" && outer.message) ||
      (typeof outer.error === "string" && outer.error) ||
      undefined,
    code: typeof error.code === "string" ? error.code : undefined,
    details,
  };
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const {
    headers: providedHeaders,
    requiresAuth = true,
    ...requestOptions
  } = options;
  const headers = new Headers(providedHeaders);
  headers.set("Accept", "application/json");

  if (requestOptions.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (requiresAuth) {
    const token = await tokenStorage.get();
    if (!token) throw new Error("Faça login para continuar.");
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...requestOptions,
    headers,
    credentials: "omit",
  });
  if (response.status === 204) return null as T;

  const responseText = await response.text();
  if (response.ok && !responseText) {
    throw new ApiError(
      "A API retornou uma resposta vazia inesperada.",
      response.status,
      null,
    );
  }
  let responseBody: unknown;

  if (responseText) {
    try {
      responseBody = JSON.parse(responseText);
    } catch {
      if (response.ok) {
        throw new ApiError(
          "Resposta inesperada do servidor.",
          response.status,
          responseText,
        );
      }
      responseBody = responseText;
    }
  }

  if (!response.ok) {
    if (response.status === 401 && requiresAuth) {
      try {
        await tokenStorage.remove();
      } finally {
        unauthorizedHandler?.();
      }
    }
    const errorDetails = getErrorDetails(responseBody);
    throw new ApiError(
      errorDetails.message ??
        (typeof responseBody === "string" && responseBody.trim()
          ? responseBody.trim()
          : undefined) ??
        `A API retornou um erro (HTTP ${response.status}).`,
      response.status,
      responseBody,
      errorDetails.code,
      errorDetails.details,
      response.headers.has("Retry-After")
        ? Number(response.headers.get("Retry-After"))
        : null,
    );
  }

  return responseBody as T;
}
