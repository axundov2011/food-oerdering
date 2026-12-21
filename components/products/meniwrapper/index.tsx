"use client";

import React, { useState } from "react";
import Title from "../../ui/Title";
import MenuItem from "../menuItem";
import styles from "./index.module.scss";
import type { Category, Product } from "@/types";

const ALL = "All";

type Props = { categoryList?: Category[]; productList?: Product[] };

const MenuWrappers = ({ categoryList = [], productList = [] }: Props) => {
  const [activeCategory, setActiveCategory] = useState(ALL);

  const products =
    activeCategory === ALL
      ? productList
      : productList.filter((product) => product.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className={styles["menu-wrapper"]}>
      <Title className={styles.title}>Our Menu</Title>

      <div className="flex flex-wrap justify-center">
        {[ALL, ...categoryList.map((category) => category.title)].map((title, index) => (
          <button
            className={`px-6 py-2 min-h-11 rounded-3xl ${
              title === activeCategory ? "bg-secondary text-white" : ""
            }`}
            key={index}
            onClick={() => setActiveCategory(title)}
          >
            {title}
          </button>
        ))}
      </div>

      {products.length === 0 && <p className="mt-8">No products here yet.</p>}
      <div className={styles["menu-grid"]}>
        {products.map((product) => (
          <MenuItem key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default MenuWrappers;
