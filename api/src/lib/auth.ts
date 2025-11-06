import { betterAuth, BetterAuthPlugin } from "better-auth";
import database from "./database";
import { expo } from "@better-auth/expo";

export const auth = betterAuth({
  plugins: [expo() as BetterAuthPlugin],
  trustedOrigins: ['todotracker://', 'http://localhost:8081'],
  database,
  emailAndPassword: {
    enabled: true,
  },
});
