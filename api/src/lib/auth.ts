import { betterAuth, BetterAuthPlugin } from "better-auth";
import database from "./database";
import { expo } from "@better-auth/expo";
import { bearer } from "better-auth/plugins";

export const auth = betterAuth({
  logger: {
    level: "info",
    log: (level, message, ...args) => {
      // Send logs to a custom logging service
      console.log({
        level,
        message,
        metadata: args,
        timestamp: new Date().toISOString()
      });
    }
  },
  advanced: {
    defaultCookieAttributes: {
      sameSite: 'none',
      secure: true,
    },
  },
  plugins: [expo() as BetterAuthPlugin, bearer() as BetterAuthPlugin],
  trustedOrigins: ['exp://', 'todotracker://', 'http://localhost:8081'],
  database,
  emailAndPassword: {
    enabled: true,
  },
});
