import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import Storage from "./storage";

export const authClient = createAuthClient({
  fetchOptions: {
    onSuccess: (ctx) => {
      console.log(ctx.response.headers)
      const authToken = ctx.response.headers.get("set-auth-token") // get the token from the response headers
      if (authToken) {
        Storage.setItem("bearer_token", authToken);
      }
    },
    auth: {
      type: "Bearer",
      token: () => Storage.getItem("bearer_token") || "" // get the token from localStorage
    }
  },
  baseURL: "https://efe2e78ed38c.ngrok-free.app",
  scheme: "exp",
  plugins: [
    expoClient({
      scheme: "exp",
      storagePrefix: "todotracker",
      storage: Storage,
    }),
  ],
});
