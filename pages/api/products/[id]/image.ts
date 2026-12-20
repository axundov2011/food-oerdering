import Product from "@/models/Product";
import { apiHandler, getId, HttpError } from "@/util/apiHandler";

// Serves a picture that was uploaded in the admin panel.
export default apiHandler({
  async GET(req, res) {
    const product = await Product.findById(getId(req)).select("img");
    const match = product?.img.match(/^data:(image\/(?:png|jpeg|webp));base64,(.+)$/);
    if (!match) throw new HttpError(404, "Image not found.");

    res.setHeader("Content-Type", match[1]);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.status(200).send(Buffer.from(match[2], "base64"));
  },
});
