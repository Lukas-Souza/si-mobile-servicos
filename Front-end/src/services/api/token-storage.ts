import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const ACCESS_TOKEN_KEY = "recife-express.access-token";
let webAccessToken: string | null = null;

export const tokenStorage = {
  get: () =>
    Platform.OS === "web"
      ? Promise.resolve(webAccessToken)
      : SecureStore.getItemAsync(ACCESS_TOKEN_KEY),

  set: (token: string) => {
    if (Platform.OS === "web") {
      webAccessToken = token;
      return Promise.resolve();
    }

    return SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
  },

  remove: () => {
    if (Platform.OS === "web") {
      webAccessToken = null;
      return Promise.resolve();
    }

    return SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  },
};
