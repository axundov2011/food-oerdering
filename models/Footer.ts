import mongoose, { type InferSchemaType, type Model } from "mongoose";

// Holds a single document: the footer of the site.
const FooterSchema = new mongoose.Schema(
  {
    location: String,
    email: String,
    phoneNumber: String,
    desc: String,
    day: String,
    time: String,
    socialMedia: [{ _id: false, icon: String, link: String }],
  },
  { timestamps: true }
);

// As stored in the database: ObjectId and Date, not the strings of types/index.ts
export type FooterRecord = InferSchemaType<typeof FooterSchema>;

const Footer: Model<FooterRecord> =
  mongoose.models.Footer || mongoose.model("Footer", FooterSchema);

export default Footer;
