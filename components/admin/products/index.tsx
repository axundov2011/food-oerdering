"use client";

import React, { useEffect, useState } from 'react'
import ProductImage from '@/components/products/ProductImage'
import axios from 'axios'
import { toast } from 'react-toastify'
import Title from '@/components/ui/Title'
import styles from './index.module.scss'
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
              <td>
                <ProductImage product={product} alt="" width={50} height={50} />
              </td>
              <td>{product._id.slice(-8)}</td>
              <td>{product.title}</td>
              <td>{product.category}</td>
              <td>{product.prices.map(formatPrice).join(" / ")}</td>
              <td>
                <button
                  className="btn-primary !bg-danger"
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
