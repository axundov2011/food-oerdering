import type { NextApiRequest, NextApiResponse } from "next";
import { serialize, type SerializeOptions } from "cookie";
import { safeEqual } from "@/util/auth";

const cookieOptions: SerializeOptions = {
  httpOnly: true, // not readable by JavaScript
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};

// POST: log in, PUT: log out. Credentials live in .env, so no database here.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { username, password } = req.body ?? {};
    const userOk = safeEqual(username, process.env.ADMIN_USERNAME);
    const passOk = safeEqual(password, process.env.ADMIN_PASSWORD);
    if (!userOk || !passOk || !process.env.ADMIN_TOKEN) {
      return res.status(401).json({ message: "Wrong Credentials" });
    }
    res.setHeader(
      "Set-Cookie",
      serialize("token", process.env.ADMIN_TOKEN, { ...cookieOptions, maxAge: 60 * 60 })
    );
    return res.status(200).json({ message: "Success" });
  }

  if (req.method === "PUT") {
    res.setHeader("Set-Cookie", serialize("token", "", { ...cookieOptions, maxAge: 0 }));
    return res.status(200).json({ message: "Success" });
  }

  res.setHeader("Allow", ["POST", "PUT"]);
  return res.status(405).json({ message: "Method not allowed." });
}
