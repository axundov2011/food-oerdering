import mongoose from "mongoose";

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
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.confirmPassword; // still present on older records
        return ret;
      },
    },
  }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
