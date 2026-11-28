import { getApiBaseUrl } from "./config";
import { ApiError } from "./api-error";
import { tokenStorage } from "./token-storage";

type ApiRequestOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
  requiresAuth?: boolean;
};

function getErrorMessage(response: unknown, status: number) {
  if (typeof response === "string" && response.trim()) {
    return response;
  }

  if (typeof response === "object" && response !== null) {
    const body = response as Record<string, unknown>;
    if (typeof body.message === "string") return body.message;
    if (typeof body.error === "string") return body.error;
  }

  return `A API retornou um erro (HTTP ${status}).`;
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
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...requestOptions,
    headers,
  });
  const responseText = await response.text();
  let responseBody: unknown;

  if (responseText) {
    try {
      responseBody = JSON.parse(responseText);
    } catch {
      responseBody = responseText;
    }
  }

  if (!response.ok) {
    throw new ApiError(
      getErrorMessage(responseBody, response.status),
      response.status,
      responseBody,
    );
  }

  return responseBody as T;
}
