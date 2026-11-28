export type DataMode = "demo" | "api";

const configuredDataMode = process.env.EXPO_PUBLIC_DATA_MODE;

if (
  configuredDataMode !== undefined &&
  configuredDataMode !== "demo" &&
  configuredDataMode !== "api"
) {
  throw new Error('EXPO_PUBLIC_DATA_MODE must be either "demo" or "api".');
}

export const DATA_MODE: DataMode = configuredDataMode ?? "demo";

export function getApiBaseUrl() {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (!apiUrl) {
    throw new Error(
      "EXPO_PUBLIC_API_URL is required when EXPO_PUBLIC_DATA_MODE is set to api.",
    );
  }

  return apiUrl.replace(/\/+$/, "");
}
