import type { DefaultSession } from "next-auth";

// Adds our own fields to the types of NextAuth. They are filled in by the
// callbacks in pages/api/auth/[...nextauth].ts.
declare module "next-auth" {
  interface Session {
    user: { id: string | null } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
  }
}
