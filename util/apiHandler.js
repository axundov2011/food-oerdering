import dbConnect from "@/util/dbConnect";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Builds an API route from { GET, POST, ... }. Every request gets an answer:
// unknown methods 405, bad input 400, duplicates 409, anything else 500.
export const apiHandler = (methods) => async (req, res) => {
  const action = methods[req.method];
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
    // Thrown by both Yup and Mongoose
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid id or value." });
    }
    if (err.code === 11000) {
      return res.status(409).json({ message: "This record already exists." });
    }
    console.error(err);
    return res.status(500).json({ message: "Something went wrong." });
  }
};

// Validates a request body and drops fields that the schema does not know.
export const validate = (schema, body) =>
  schema.validate(body ?? {}, { stripUnknown: true });

// Mongoose documents -> plain JSON that server pages can pass to client components.
export const toJSON = (value) => JSON.parse(JSON.stringify(value));
