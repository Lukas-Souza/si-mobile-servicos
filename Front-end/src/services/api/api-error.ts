export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly response: unknown,
    public readonly code?: string,
    public readonly details: { field?: string; message: string }[] = [],
    public readonly retryAfter: number | null = null,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function getErrorMessage(error: unknown) {
  if (error instanceof ApiError && error.details.length > 0) {
    const details = error.details
      .map(({ field, message }) => (field ? `${field}: ${message}` : message))
      .join(" ");
    return `${error.message} ${details}`;
  }
  return error instanceof Error ? error.message : "Ocorreu um erro inesperado.";
}
