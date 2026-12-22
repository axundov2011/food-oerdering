"use client";

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import styles from '@/components/ui/table.module.scss'
import Title from '@/components/ui/Title'
import { ORDER_STATUSES, formatPrice } from '@/util/constants'
import { getErrorMessage } from '@/util/getErrorMessage'
import type { Order as OrderData } from '@/types'

const Order = () => {
  const [orders, setOrders] = useState<OrderData[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get<OrderData[]>("/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  return (
    <div className={styles.cartTable}>
      <Title>Orders</Title>
      {error && <p className="text-danger">{error}</p>}
      {!error && !orders && <p>Loading...</p>}
      {orders?.length === 0 && <p>You have no orders yet.</p>}
      {orders && orders.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>order id</th>
              <th>address</th>
              <th>date</th>
              <th>total</th>
              <th>status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                {/* data-label: the column name shown where the row is a card */}
                <td data-label="ORDER ID" className="whitespace-nowrap">
                  <Link href={`/order/${order._id}`} className={styles.orderLink}>
                    {order._id.slice(-8)}
                  </Link>
                </td>
                <td data-label="ADDRESS" className={styles.breakable}>{order.address}</td>
                <td data-label="DATE">{new Date(order.createdAt).toLocaleString()}</td>
                <td data-label="TOTAL" className="whitespace-nowrap">{formatPrice(order.total)}</td>
                <td data-label="STATUS">{ORDER_STATUSES[order.status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Order
