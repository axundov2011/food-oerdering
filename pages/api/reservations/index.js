import Reservation from "@/models/Reservation";
import { reservationSchema } from "@/schema/reservationSchema";
import { apiHandler, validate } from "@/util/apiHandler";
import { requireAdmin } from "@/util/auth";

export default apiHandler({
  async GET(req, res) {
    requireAdmin(req);
    res.status(200).json(await Reservation.find().sort({ date: -1 }));
  },
  async POST(req, res) {
    const data = await validate(reservationSchema, req.body);
    await Reservation.create(data);
    res.status(201).json({ message: "Success" });
  },
});
