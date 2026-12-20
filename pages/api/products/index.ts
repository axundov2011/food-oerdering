import Product from "@/models/Product";
import { productSchema } from "@/schema/product";
import { apiHandler, validate } from "@/util/apiHandler";
import { requireAdmin } from "@/util/auth";

// Room for the picture, which the browser shrinks before sending
export const config = { api: { bodyParser: { sizeLimit: "3mb" } } };

export default apiHandler({
  async GET(req, res) {
    res.status(200).json(await Product.find());
  },
  async POST(req, res) {
    requireAdmin(req);
    const data = await validate(productSchema, req.body);
    res.status(201).json(await Product.create(data));
  },
});
