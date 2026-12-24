"use client";

import React, { useEffect, useState } from 'react'
import ProductImage from '@/components/products/ProductImage'
import axios from 'axios'
import { toast } from 'react-toastify'
import Title from '@/components/ui/Title'
import styles from '@/components/ui/table.module.scss'
import { formatPrice } from '@/util/constants'
import { getErrorMessage } from '@/util/getErrorMessage'
import type { Product } from '@/types'

const Poruducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios
      .get<Product[]>("/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => toast.error(getErrorMessage(err)));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`/api/products/${id}`);
      setProducts((prev) => prev.filter((product) => product._id !== id));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div className={styles.cartTable}>
      <Title>Products</Title>
      <table>
        <thead>
          <tr>
            <th>image</th>
            <th>id</th>
            <th>title</th>
            <th>category</th>
            <th>prices</th>
            <th>action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              {/* data-label: the column name shown where the row is a card */}
              <td data-label="IMAGE">
                <ProductImage product={product} alt="" width={50} height={50} />
              </td>
              <td data-label="ID">{product._id.slice(-8)}</td>
              <td data-label="TITLE" className={styles.breakable}>{product.title}</td>
              <td data-label="CATEGORY">{product.category}</td>
              <td data-label="PRICES">{product.prices.map(formatPrice).join(" / ")}</td>
              <td>
                <button
                  className="btn-primary !bg-danger text-white"
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Poruducts
