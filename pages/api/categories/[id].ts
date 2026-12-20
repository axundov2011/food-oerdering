import Category from "@/models/Category";
import { apiHandler, getId, HttpError } from "@/util/apiHandler";
import { requireAdmin } from "@/util/auth";

export default apiHandler({
  async GET(req, res) {
    const category = await Category.findById(getId(req));
    if (!category) throw new HttpError(404, "Category not found.");
    res.status(200).json(category);
  },
  async DELETE(req, res) {
    requireAdmin(req);
    const category = await Category.findByIdAndDelete(getId(req));
    if (!category) throw new HttpError(404, "Category not found.");
    res.status(200).json(category);
  },
});
