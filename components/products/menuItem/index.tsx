"use client";

import ProductImage from "@/components/products/ProductImage";
import Link from "next/link";
import React from "react";
import styles from "./index.module.scss";
import { RiShoppingCart2Fill } from "react-icons/ri";
import { useAppDispatch } from "@/redux/hooks";
import { toast } from "react-toastify";
import { addProduct } from "@/redux/cartSlice";
import { formatPrice } from "@/util/constants";
import type { Product } from "@/types";

const MenuItem = ({ product }: { product: Product }) => {
  const dispatch = useAppDispatch();
  const { _id, title, desc, img, category, prices } = product;

  // Quick add: smallest size, no extras
  const handleAdd = () => {
    dispatch(
      addProduct({
        productId: _id,
        title,
        img,
        category,
        size: 0,
        extras: [],
        price: prices[0],
      })
    );
    toast.success(`${title} added to cart`);
  };

  return (
    <div className={styles["menu-item"]}>
      <div className={styles["image-container"]}>
        <Link href={`/product/${_id}`}>
          <div className={styles["image-wrapper"]}>
            <ProductImage product={product} fill style={{ objectFit: "contain" }} />
          </div>
        </Link>
      </div>
      <div className={styles["content"]}>
        <h4>{title}</h4>
        <p>{desc}</p>
        <div className={styles["bottom-section"]}>
          <span className={styles["price"]}>{formatPrice(prices[0])}</span>
          <button
            className={styles["cart-button"]}
            onClick={handleAdd}
            aria-label={`Add ${title} to cart`}
          >
            <RiShoppingCart2Fill />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
