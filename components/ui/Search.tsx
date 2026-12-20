"use client";

import React, { useEffect, useState } from "react";
import OutsideClickHandler from "react-outside-click-handler";
import Title from "./Title";
import ProductImage from "@/components/products/ProductImage";
import Link from "next/link";
import axios from "axios";
import { GiCancel } from "react-icons/gi";
import { formatPrice } from "@/util/constants";
import { getErrorMessage } from "@/util/getErrorMessage";
import type { Product } from "@/types";

const MAX_RESULTS = 5;

type Props = { setIsSearchModal: (isOpen: boolean) => void };

const Search = ({ setIsSearchModal }: Props) => {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const close = () => setIsSearchModal(false);

  useEffect(() => {
    axios
      .get<Product[]>("/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  const results = (products ?? [])
    .filter(({ title }) => title.toLowerCase().includes(text.trim().toLowerCase()))
    .slice(0, MAX_RESULTS);

  return (
    <div className="fixed top-0 left-0 w-screen h-screen z-50 
    after:content-[''] after:w-screen after:h-screen after:bg-white 
    after:absolute after:top-0 after:left-0 after:opacity-60 grid place-content-center">
      <OutsideClickHandler onOutsideClick={close}>
        <div className="w-full h-full grid place-content-center relative">
          <div className="relative z-50 md:w-[600px] w-[370px] max-w-full bg-white text-secondary border-2 p-10 rounded-3xl">
            <Title className="text-[40px] text-center">Search</Title>
            <input
              type="text"
              placeholder="search..."
              className="border w-full my-10 p-2"
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoFocus
            />
            {error && <p className="text-danger">{error}</p>}
            {!error && !products && <p>Loading...</p>}
            {products && results.length === 0 && <p>Nothing found.</p>}
            <ul>
              {results.map((product) => (
                <li key={product._id}>
                  <Link
                    href={`/product/${product._id}`}
                    onClick={close}
                    className="flex items-center justify-between p-1 hover:bg-primary transition-all"
                  >
                    <ProductImage product={product} alt="" width={48} height={48} />
                    <span className="font-bold">{product.title}</span>
                    <span className="font-bold">{formatPrice(product.prices[0])}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <button className="absolute top-4 right-4" onClick={close} aria-label="Close">
              <GiCancel size={30} className="transition-all" />
            </button>
          </div>
        </div>
      </OutsideClickHandler>
    </div>
  );
};

export default Search;
