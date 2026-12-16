import mongoose from "mongoose";

const ReservationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    email: { type: String, required: true },
    persons: { type: Number, required: true },
    // Local restaurant time exactly as entered: "2026-12-31T19:30"
    date: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Reservation ||
  mongoose.model("Reservation", ReservationSchema);
