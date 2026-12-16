"use client";

import Image from "next/image";
import React, { useState } from "react";
import { getFallbackImage } from "@/util/productImage";

// Picture of a product. If it does not load, shows one that fits the category.
const ProductImage = ({ product, alt = product.title, ...props }) => {
  const [brokenImg, setBrokenImg] = useState(null);
  const isBroken = !product.img || product.img === brokenImg;

  return (
    <Image
      {...props}
      src={isBroken ? getFallbackImage(product) : product.img}
      alt={alt}
      unoptimized
      onError={() => setBrokenImg(product.img)}
    />
  );
};

export default ProductImage;
