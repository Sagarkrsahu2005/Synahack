import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

export default {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        // This is a placeholder - you'll need to implement proper user verification
        // against your database
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // TODO: Verify credentials against your database
        // For now, returning a mock user
        const user = {
          id: "1",
          name: "User",
          email: credentials.email as string,
        };

        return user;
      },
    }),
  ],
} satisfies NextAuthConfig;
