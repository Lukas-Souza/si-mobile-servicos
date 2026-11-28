export type DataMode = "demo" | "api";

const configuredDataMode = process.env.EXPO_PUBLIC_DATA_MODE;

if (
  configuredDataMode !== undefined &&
  configuredDataMode !== "demo" &&
  configuredDataMode !== "api"
) {
  throw new Error('EXPO_PUBLIC_DATA_MODE must be either "demo" or "api".');
}

export const DATA_MODE: DataMode = configuredDataMode ?? "api";

export function getApiBaseUrl() {
  const apiUrl =
    process.env.EXPO_PUBLIC_API_URL?.trim() ||
    "https://recife-express.onrender.com";
  if (!/^https?:\/\//i.test(apiUrl)) {
    throw new Error("EXPO_PUBLIC_API_URL deve ser uma URL HTTP ou HTTPS.");
  }
  return apiUrl.replace(/\/+$/, "");
}
