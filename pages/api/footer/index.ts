import Footer from "@/models/Footer";
import { footerSchema } from "@/schema/footer";
import { apiHandler, validate } from "@/util/apiHandler";
import { requireAdmin } from "@/util/auth";

export default apiHandler({
  async GET(req, res) {
    res.status(200).json(await Footer.findOne());
  },
  async PUT(req, res) {
    requireAdmin(req);
    const data = await validate(footerSchema, req.body);
    const footer = await Footer.findOneAndUpdate({}, data, { new: true, upsert: true });
    res.status(200).json(footer);
  },
});
