import type { NextApiHandler, NextApiRequest } from "next";
import type { Schema } from "yup";
import dbConnect from "@/util/dbConnect";

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// Builds an API route from { GET, POST, ... }. Every request gets an answer:
// unknown methods 405, bad input 400, duplicates 409, anything else 500.
export const apiHandler = (
  methods: Record<string, NextApiHandler | undefined>
): NextApiHandler => async (req, res) => {
  const action = methods[req.method ?? ""];
  if (!action) {
    res.setHeader("Allow", Object.keys(methods));
    return res.status(405).json({ message: "Method not allowed." });
  }

  try {
    await dbConnect();
    await action(req, res);
  } catch (err) {
    if (err instanceof HttpError) {
      return res.status(err.status).json({ message: err.message });
    }
    // Anything can be thrown, so nothing is known about these fields yet
    const { name, message, code }: { name?: unknown; message?: unknown; code?: unknown } =
      typeof err === "object" && err !== null ? err : {};
    // Thrown by both Yup and Mongoose
    if (name === "ValidationError") {
      return res.status(400).json({ message });
    }
    if (name === "CastError") {
      return res.status(400).json({ message: "Invalid id or value." });
    }
    if (code === 11000) {
      return res.status(409).json({ message: "This record already exists." });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong." });
  }
};

// Validates a request body and drops fields that the schema does not know.
export const validate = <T>(schema: Schema<T>, body: unknown): Promise<T> =>
  schema.validate(body ?? {}, { stripUnknown: true });

// The id from a route like /api/orders/[id]. For TypeScript a query value can
// also be an array or missing.
export const getId = (req: NextApiRequest): string => {
  const { id } = req.query;
  if (typeof id !== "string") throw new HttpError(400, "Invalid id or value.");
  return id;
};

// Mongoose documents -> plain JSON that server pages can pass to client components.
// The caller names the result: toJSON<Product>(doc). TypeScript trusts it, it is not checked.
export const toJSON = <T>(value: unknown): T => JSON.parse(JSON.stringify(value));
