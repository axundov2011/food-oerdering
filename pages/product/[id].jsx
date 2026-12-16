import Title from "@/components/ui/Title";
import Image from "next/image";
import ProductImage from "@/components/products/ProductImage";
import React, { useState } from "react";
import styles from "./index.module.scss";
import { addProduct } from "@/redux/cartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { isValidObjectId } from "mongoose";
import Product from "@/models/Product";
import dbConnect from "@/util/dbConnect";
import { toJSON } from "@/util/apiHandler";
import { SIZES, formatPrice } from "@/util/constants";

const SIZE_PIXELS = [32, 48, 64];

const ProductDetail = ({ product }) => {
  const { _id, title, desc, img, category, extraOptions } = product;
  // Older records can hold more prices than there are sizes
  const prices = product.prices.slice(0, SIZES.length);
  const [size, setSize] = useState(0);
  const [extras, setExtras] = useState([]);
  const dispatch = useDispatch();

  // Calculated on every render, so it can never drift from the selection
  const price = extras.reduce((sum, extra) => sum + extra.price, prices[size]);

  const toggleExtra = (checked, extra) =>
    setExtras((prev) =>
      checked ? [...prev, extra] : prev.filter((item) => item._id !== extra._id)
    );

  const handleClick = () => {
    dispatch(addProduct({ productId: _id, title, img, category, size, extras, price }));
    toast.success(`${title} added to cart`);
  };

  return (
    <div className={styles["product-container"]}>
      <div className={styles["image-wrapper"]}>
        <ProductImage product={product} fill style={{ objectFit: "contain" }} />
      </div>

      <div className={styles["content"]}>
        <Title className="text-6xl">{title}</Title>
        <span className={styles["price"]}>{formatPrice(price)}</span>
        <p>{desc}</p>

        <div className={styles["sizes"]}>
          <h4>Choose the size</h4>
          <div className={styles["size-options"]}>
            {prices.map((_, index) => (
              <button
                type="button"
                key={index}
                className={`${styles["size-option"]} ${
                  index === size ? "ring-4 ring-primary" : ""
                }`}
                style={{ width: SIZE_PIXELS[index], height: SIZE_PIXELS[index] }}
                aria-pressed={index === size}
                onClick={() => setSize(index)}
              >
                <Image src="/images/pizza-animasyon.jpg" alt="" fill sizes="64px" />
                <span className={styles["size-label"]}>{SIZES[index]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles["checkbox-options"]}>
          {extraOptions.map((extra) => (
            <label key={extra._id}>
              <input
                type="checkbox"
                onChange={(e) => toggleExtra(e.target.checked, extra)}
              />
              <span>
                {extra.text} (+{formatPrice(extra.price)})
              </span>
            </label>
          ))}
        </div>

        <button className={styles["cart-button"]} onClick={handleClick}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export const getServerSideProps = async ({ params }) => {
  if (!isValidObjectId(params.id)) return { notFound: true };
  await dbConnect();
  const product = await Product.findById(params.id);
  if (!product) return { notFound: true };
  // key: switching to another product resets the chosen size and extras
  return { props: { key: params.id, product: toJSON(product) } };
};

export default ProductDetail;
