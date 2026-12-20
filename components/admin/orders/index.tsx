"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Title from "@/components/ui/Title";
import styles from "@/components/profile/order/index.module.scss";
import { ORDER_STATUSES, formatPrice } from "@/util/constants";
import { getErrorMessage } from "@/util/getErrorMessage";
import type { Order } from "@/types";

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    axios
      .get<Order[]>("/api/orders?all=1")
      .then((res) => setOrders(res.data))
      .catch((err) => toast.error(getErrorMessage(err)));
  }, []);

  const nextStage = async (order: Order) => {
    try {
      const res = await axios.put<Order>(`/api/orders/${order._id}`, { status: order.status });
      setOrders((prev) => prev.map((item) => (item._id === order._id ? res.data : item)));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div className={styles.cartTable}>
      <Title>Orders</Title>
      <table>
        <thead>
          <tr>
            <th>order id</th>
            <th>products</th>
            <th>customer</th>
            <th>total</th>
            <th>payment</th>
            <th>status</th>
            <th>action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order._id.slice(-8)}</td>
              <td>
                {order.items.map((item) => (
                  <div key={item._id}>
                    {item.quantity} x {item.title} ({item.size})
                    {item.extras.length > 0 && ` + ${item.extras.join(", ")}`}
                  </div>
                ))}
              </td>
              <td>
                {order.customer}
                <br />
                {order.phoneNumber}
                <br />
                {order.address}
              </td>
              <td>{formatPrice(order.total)}</td>
              <td>{order.method}</td>
              <td>{ORDER_STATUSES[order.status]}</td>
              <td>
                {order.status < ORDER_STATUSES.length - 1 && (
                  <button className="btn-primary !bg-success" onClick={() => nextStage(order)}>
                    Next Stage
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
