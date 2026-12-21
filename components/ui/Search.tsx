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

  // The window fits the screen (p-4 around it, max-h-full), and only the
  // result list scrolls inside it when there is not enough room.
  // display="contents": the click-outside wrapper adds no box of its own,
  // so a click anywhere outside the white window closes it.
  return (
    <div className="fixed inset-0 z-50 bg-white/60 flex items-center justify-center p-4">
      <OutsideClickHandler onOutsideClick={close} display="contents">
        <div className="relative flex flex-col w-full max-w-[600px] max-h-full bg-white text-secondary border-2 p-5 sm:p-10 rounded-3xl">
          <Title className="text-3xl sm:text-[40px] text-center">Search</Title>
          <input
            type="text"
            placeholder="search..."
            className="border w-full my-5 sm:my-10 p-2"
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoFocus
          />
          {error && <p className="text-danger">{error}</p>}
          {!error && !products && <p>Loading...</p>}
          {products && results.length === 0 && <p>Nothing found.</p>}
          <ul className="min-h-0 overflow-y-auto">
            {results.map((product) => (
              <li key={product._id}>
                <Link
                  href={`/product/${product._id}`}
                  onClick={close}
                  className="flex items-center gap-3 p-1 hover:bg-primary transition-all"
                >
                  <ProductImage product={product} alt="" width={48} height={48} className="shrink-0" />
                  <span className="font-bold flex-1 min-w-0 break-words">{product.title}</span>
                  <span className="font-bold shrink-0">{formatPrice(product.prices[0])}</span>
                </Link>
              </li>
            ))}
          </ul>
          <button
            className="absolute top-2 right-2 sm:top-4 sm:right-4 w-11 h-11 grid place-content-center"
            onClick={close}
            aria-label="Close"
          >
            <GiCancel size={30} className="transition-all" />
          </button>
        </div>
      </OutsideClickHandler>
    </div>
  );
};

export default Search;
