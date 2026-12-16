import Product from "@/models/Product";
import { apiHandler, HttpError } from "@/util/apiHandler";
import { requireAdmin } from "@/util/auth";

export default apiHandler({
  async GET(req, res) {
    const product = await Product.findById(req.query.id);
    if (!product) throw new HttpError(404, "Product not found.");
    res.status(200).json(product);
  },
  async DELETE(req, res) {
    requireAdmin(req);
    const product = await Product.findByIdAndDelete(req.query.id);
    if (!product) throw new HttpError(404, "Product not found.");
    res.status(200).json(product);
  },
});
