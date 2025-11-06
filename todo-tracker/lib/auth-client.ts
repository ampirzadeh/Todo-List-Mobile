import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
  baseURL: "http://localhost:8000",
  disableDefaultFetchPlugins: true,
  plugins: [
    expoClient({
      scheme: "todotracker",
      storagePrefix: "todotracker",
      storage: SecureStore,
    }),
  ],
});
