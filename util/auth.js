import { timingSafeEqual, createHash } from "crypto";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { HttpError } from "@/util/apiHandler";

const sha256 = (value) => createHash("sha256").update(value).digest();

// Constant-time comparison. An unset secret never matches.
export const safeEqual = (value, secret) =>
  typeof value === "string" &&
  Boolean(secret) &&
  timingSafeEqual(sha256(value), sha256(secret));

export const isAdmin = (req) =>
  safeEqual(req.cookies?.token, process.env.ADMIN_TOKEN);

export const requireAdmin = (req) => {
  if (!isAdmin(req)) throw new HttpError(401, "Admin login required.");
};

// Id of the signed-in user, or null.
export const getUserId = async (req, res) => {
  const session = await getServerSession(req, res, authOptions);
  return session?.user?.id ?? null;
};

export const requireUser = async (req, res) => {
  const id = await getUserId(req, res);
  if (!id) throw new HttpError(401, "Please log in first.");
  return id;
};
