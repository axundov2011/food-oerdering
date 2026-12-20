import mongoose, { type InferSchemaType, type Model } from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      maxlength: 60,
    },

  },
  { timestamps: true }
);

// As stored in the database: ObjectId and Date, not the strings of types/index.ts
export type CategoryRecord = InferSchemaType<typeof CategorySchema>;

const Category: Model<CategoryRecord> =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);

export default Category;
