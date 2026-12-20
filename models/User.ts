import mongoose, { type InferSchemaType, type Model } from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String },
    address: { type: String },
    job: { type: String },
    bio: { type: String },
    // Absent for users who sign in with GitHub or Google.
    // Never loaded unless a query asks for "+password".
    password: { type: String, select: false },
    provider: { type: String },
    providerAccountId: { type: String },
  },
  { timestamps: true }
);

// Set after the schema is built: inside it, TypeScript loses the field types.
UserSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.password;
    // Still present on older records, but not a field of the schema
    Reflect.deleteProperty(ret, "confirmPassword");
    return ret;
  },
});

// As stored in the database: ObjectId and Date, not the strings of types/index.ts
export type UserRecord = InferSchemaType<typeof UserSchema>;

const User: Model<UserRecord> =
  mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
