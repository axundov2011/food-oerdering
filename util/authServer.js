import { cookies } from "next/headers";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { safeEqual } from "@/util/auth";

// Server helpers for app/ pages. They read the request through next/headers,
// which works only in app/, so they stay out of util/auth.js (used by pages/api).

// Id of the signed-in user, or null.
export const getCurrentUserId = async () => {
  const session = await getServerSession(authOptions);
  return session?.user?.id ?? null;
};

export const isAdminRequest = () =>
  safeEqual(cookies().get("token")?.value, process.env.ADMIN_TOKEN);
