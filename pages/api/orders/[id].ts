import Order from "@/models/Order";
import { apiHandler, getId, HttpError } from "@/util/apiHandler";
import { requireAdmin } from "@/util/auth";
import { ORDER_STATUSES } from "@/util/constants";

export default apiHandler({
  // Moves the order to its next stage. The status the admin saw is part of the
  // filter, so a double click cannot skip a stage.
  async PUT(req, res) {
    requireAdmin(req);
    const status = Number(req.body?.status);
    if (!Number.isInteger(status) || status < 0 || status >= ORDER_STATUSES.length - 1) {
      throw new HttpError(400, "This order has no next stage.");
    }
    const order = await Order.findOneAndUpdate(
      { _id: getId(req), status },
      { $inc: { status: 1 } },
      { new: true }
    );
    if (!order) throw new HttpError(409, "Order not found or already updated. Refresh the page.");
    res.status(200).json(order);
  },
});
