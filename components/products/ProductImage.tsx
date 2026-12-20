"use client";

import Image, { type ImageProps } from "next/image";
import React, { useState } from "react";
import { getFallbackImage } from "@/util/productImage";
import type { Product } from "@/types";

// A product or a cart line: only these three fields are needed.
// The rest (width, fill, style...) goes to next/image.
type Props = Omit<ImageProps, "src" | "alt"> & {
  product: Pick<Product, "title" | "img" | "category">;
  alt?: string;
};

// Picture of a product. If it does not load, shows one that fits the category.
const ProductImage = ({ product, alt = product.title, ...props }: Props) => {
  const [brokenImg, setBrokenImg] = useState<string | null>(null);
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
