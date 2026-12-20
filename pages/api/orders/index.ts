import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import { orderSchema } from "@/schema/order";
import { apiHandler, HttpError, validate } from "@/util/apiHandler";
import { requireAdmin, requireUser } from "@/util/auth";
import { SIZES } from "@/util/constants";

const roundPrice = (value: number) => Math.round(value * 100) / 100;

export default apiHandler({
  // Own orders, or all of them for the admin panel with ?all=1
  async GET(req, res) {
    let filter: { user?: string } = {};
    if (req.query.all) requireAdmin(req);
    else filter = { user: await requireUser(req, res) };
    res.status(200).json(await Order.find(filter).sort({ createdAt: -1 }));
  },

  async POST(req, res) {
    const userId = await requireUser(req, res);
    const { items, phoneNumber, address } = await validate(orderSchema, req.body);

    const user = await User.findById(userId);
    if (!user) throw new HttpError(401, "Please log in first.");

    const products = await Product.find({
      _id: { $in: items.map((item) => item.productId) },
    });

    const orderItems = items.map((item) => {
      const product = products.find((p) => p._id.toString() === item.productId);
      const basePrice = product?.prices[item.size];
      if (!product || basePrice === undefined) {
        throw new HttpError(400, "A product in your cart is no longer available.");
      }
      const extras = [...new Set(item.extras)].map((id) => {
        const extra = product.extraOptions.id(id);
        if (!extra) {
          throw new HttpError(400, `An extra of ${product.title} is no longer available.`);
        }
        return extra;
      });
      return {
        product: product._id,
        title: product.title,
        size: SIZES[item.size],
        extras: extras.map((extra) => extra.text),
        // A missing price gives NaN, and then the order is refused, not sold for free
        price: roundPrice(extras.reduce((sum, e) => sum + Number(e.price), basePrice)),
        quantity: item.quantity,
      };
    });

    const order = await Order.create({
      user: userId,
      customer: user.fullName,
      phoneNumber,
      address,
      items: orderItems,
      total: roundPrice(
        orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      ),
    });
    res.status(201).json(order);
  },
});
