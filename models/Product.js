import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, maxlength: 60 },
    desc: { type: String, required: true, maxlength: 300 },
    // [small, medium, large]
    prices: {
      type: [Number],
      validate: {
        validator: (prices) => prices.length > 0,
        message: "At least one price is required.",
      },
    },
    // Title of the category
    category: { type: String, required: true },
    // A URL, a path under /public, or an uploaded picture as a data: URL
    img: { type: String, required: true },
    extraOptions: {
      type: [{ text: { type: String }, price: { type: Number } }],
    },
  },
  {
    timestamps: true,
    toJSON: {
      // Uploaded pictures are served by their own route, so that lists stay small.
      transform: (doc, ret) => {
        if (ret.img?.startsWith("data:")) {
          ret.img = `/api/products/${ret._id}/image`;
        }
        return ret;
      },
    },
  }
);

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
