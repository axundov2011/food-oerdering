import Image from "next/image";
import { isValidObjectId } from "mongoose";
import { notFound, redirect } from "next/navigation";
import styles from "./index.module.scss";
import OrderModel from "@/models/Order";
import dbConnect from "@/util/dbConnect";
import { toJSON } from "@/util/apiHandler";
import { getCurrentUserId, isAdminRequest } from "@/util/authServer";
import { ORDER_STATUSES, formatPrice } from "@/util/constants";
import type { Order } from "@/types";

// Checks the session and the admin cookie on every request.
export const dynamic = "force-dynamic";

const STATUS_IMAGES = [
  "/images/paid.png",
  "/images/bake.png",
  "/images/bike.png",
  "/images/delivered.png",
];

export default async function OrderPage({ params }: { params: { id: string } }) {
  const userId = await getCurrentUserId();
  const admin = isAdminRequest();
  if (!userId && !admin) redirect("/auth/login/login");
  if (!isValidObjectId(params.id)) notFound();

  await dbConnect();
  const found = await OrderModel.findById(params.id);
  // Someone else's order looks the same as a missing one
  if (!found || (!admin && found.user.toString() !== userId)) notFound();
  const order = toJSON<Order>(found);

  return (
    <div className={styles.container}>
      {/* Sifariş Cədvəli */}
      <div className={`${styles.cartTable} overflow-x-auto`}>
        <table>
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>PRODUCTS</th>
              <th>CUSTOMER</th>
              <th>ADDRESS</th>
              <th>TOTAL</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{order._id.slice(-8)}</td>
              <td>
                {order.items.map((item) => (
                  <div key={item._id}>
                    {item.quantity} x {item.title} ({item.size})
                    {item.extras.length > 0 && ` + ${item.extras.join(", ")}`}
                  </div>
                ))}
              </td>
              <td>{order.customer}</td>
              <td>{order.address}</td>
              <td>{formatPrice(order.total)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Cari mərhələ hərəkətlidir, gələcək mərhələlər solğundur */}
      <div className={styles.statusContainer}>
        {ORDER_STATUSES.map((status, index) => (
          <div
            key={status}
            className={`${styles.statusStep} ${index === order.status ? styles.animate : ""} ${
              index > order.status ? "opacity-40" : ""
            }`}
          >
            <Image
              src={STATUS_IMAGES[index]}
              alt=""
              width={40}
              height={40}
              style={{ objectFit: "contain" }}
            />
            <span>{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
