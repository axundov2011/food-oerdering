import Category from "@/models/Category";
import { categorySchema } from "@/schema/category";
import { apiHandler, validate } from "@/util/apiHandler";
import { requireAdmin } from "@/util/auth";

export default apiHandler({
  async GET(req, res) {
    res.status(200).json(await Category.find());
  },
  async POST(req, res) {
    requireAdmin(req);
    const data = await validate(categorySchema, req.body);
    res.status(201).json(await Category.create(data));
  },
});
