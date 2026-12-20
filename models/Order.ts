import mongoose, { type InferSchemaType, type Model } from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    customer: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    address: { type: String, required: true, maxlength: 300 },
    // Titles and prices are copied, so later menu changes keep old orders intact.
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        title: String,
        size: String,
        extras: [String],
        price: Number,
        quantity: Number,
      },
    ],
    total: { type: Number, required: true },
    method: { type: String, default: "cash" },
    // Index in ORDER_STATUSES (util/constants.ts)
    status: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// As stored in the database: ObjectId and Date, not the strings of types/index.ts
export type OrderRecord = InferSchemaType<typeof OrderSchema>;

const Order: Model<OrderRecord> =
  mongoose.models.Order || mongoose.model("Order", OrderSchema);

export default Order;
