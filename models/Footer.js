import mongoose from "mongoose";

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

export default mongoose.models.Footer || mongoose.model("Footer", FooterSchema);
