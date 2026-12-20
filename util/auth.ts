import { timingSafeEqual, createHash } from "crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { HttpError } from "@/util/apiHandler";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

// Constant-time comparison. An unset secret never matches.
export const safeEqual = (value: unknown, secret: string | undefined): boolean =>
  typeof value === "string" &&
  !!secret &&
  timingSafeEqual(sha256(value), sha256(secret));

export const isAdmin = (req: NextApiRequest) =>
  safeEqual(req.cookies?.token, process.env.ADMIN_TOKEN);

export const requireAdmin = (req: NextApiRequest) => {
  if (!isAdmin(req)) throw new HttpError(401, "Admin login required.");
};

// Id of the signed-in user, or null.
export const getUserId = async (req: NextApiRequest, res: NextApiResponse) => {
  const session = await getServerSession(req, res, authOptions);
  return session?.user?.id ?? null;
};

export const requireUser = async (req: NextApiRequest, res: NextApiResponse) => {
  const id = await getUserId(req, res);
  if (!id) throw new HttpError(401, "Please log in first.");
  return id;
};
