import Image from "next/image";
import { isValidObjectId } from "mongoose";
import styles from "./index.module.scss";
import OrderModel from "@/models/Order";
import dbConnect from "@/util/dbConnect";
import { toJSON } from "@/util/apiHandler";
import { getUserId, isAdmin } from "@/util/auth";
import { ORDER_STATUSES, formatPrice } from "@/util/constants";

const STATUS_IMAGES = [
  "/images/paid.png",
  "/images/bake.png",
  "/images/bike.png",
  "/images/delivered.png",
];

const Order = ({ order }) => {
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
};

export const getServerSideProps = async ({ req, res, params }) => {
  const userId = await getUserId(req, res);
  const admin = isAdmin(req);
  if (!userId && !admin) {
    return { redirect: { destination: "/auth/login/login", permanent: false } };
  }
  if (!isValidObjectId(params.id)) return { notFound: true };

  await dbConnect();
  const order = await OrderModel.findById(params.id);
  // Someone else's order looks the same as a missing one
  if (!order || (!admin && order.user.toString() !== userId)) return { notFound: true };
  return { props: { order: toJSON(order) } };
};

export default Order;
