"use client";

import React, { useEffect, useState, type ChangeEvent } from "react";
import OutsideClickHandler from "react-outside-click-handler";
import { GiCancel } from "react-icons/gi";
import { useFormik } from "formik";
import axios from "axios";
import { toast } from "react-toastify";
import styles from "./index.module.scss";
import Title from "@/components/ui/Title";
import { productSchema, type ProductValues } from "@/schema/product";
import { SIZES } from "@/util/constants";
import { shrinkImage } from "@/util/shrinkImage";
import { getErrorMessage } from "@/util/getErrorMessage";
import type { Category } from "@/types";

type Props = { setAddPorductModal: (isOpen: boolean) => void; onCreated: () => void };

// An empty number field holds "", not a number
type FormValues = Omit<ProductValues, "prices"> & { prices: (number | "")[] };

const AddProduct = ({ setAddPorductModal, onCreated }: Props) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [extra, setExtra] = useState({ text: "", price: "" });
  const close = () => setAddPorductModal(false);

  useEffect(() => {
    axios
      .get<Category[]>("/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => toast.error(getErrorMessage(err)));
  }, []);

  const formik = useFormik<FormValues>({
    initialValues: {
      img: "",
      title: "",
      desc: "",
      category: "",
      prices: ["", "", ""],
      extraOptions: [],
    },
    validationSchema: productSchema,
    onSubmit: async (values) => {
      try {
        await axios.post("/api/products", values);
        toast.success("Product created");
        onCreated();
        close();
      } catch (err) {
        toast.error(getErrorMessage(err));
      }
    },
  });
  const { values, errors, touched, setFieldValue, getFieldProps } = formik;

  const handleImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setFieldValue("img", await shrinkImage(file));
    } catch {
      setFieldValue("img", "");
      toast.error("This file is not a picture that the browser can open.");
    }
  };

  const addExtra = () => {
    const text = extra.text.trim();
    const price = Number(extra.price);
    if (!text || extra.price === "" || !(price >= 0)) {
      toast.error("Enter a name and a price for the extra.");
      return;
    }
    setFieldValue("extraOptions", [...values.extraOptions, { text, price }]);
    setExtra({ text: "", price: "" });
  };

  const removeExtra = (index: number) =>
    setFieldValue("extraOptions", values.extraOptions.filter((_, i) => i !== index));

  const showError = (name: Exclude<keyof FormValues, "extraOptions">) => {
    if (!touched[name] || !errors[name]) return null;
    const message = [errors[name]].flat().find(Boolean);
    return <p className="text-danger text-xs">{message}</p>;
  };

  return (
    <div className={styles.productModal}>
      <OutsideClickHandler onOutsideClick={close}>
        <div className={styles.outsideClickHandler}>
          <form
            className={`${styles.modalContent} max-h-screen overflow-y-auto`}
            onSubmit={formik.handleSubmit}
            noValidate
          >
            <Title className={styles.modalTitle}>Add a New Product</Title>
            <div>
              <label className="font-semibold">
                Choose an image{" "}
                <input type="file" accept="image/*" onChange={handleImage} />
              </label>
              {values.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={values.img} alt="Preview" className="h-24 mt-2" />
              )}
              {showError("img")}
            </div>
            <div className={styles.listItem}>
              <label htmlFor="title">Title</label>
              <input
                id="title"
                className={styles.inputField}
                type="text"
                maxLength={60}
                placeholder="Write a title"
                {...getFieldProps("title")}
              />
              {showError("title")}
            </div>
            <div className={styles.listItem}>
              <label htmlFor="desc">Description</label>
              <textarea
                id="desc"
                className={styles.inputField}
                maxLength={300}
                placeholder="Write a description"
                {...getFieldProps("desc")}
              />
              {showError("desc")}
            </div>
            <div className={styles.listItem}>
              <label htmlFor="category">Category</label>
              <select
                id="category"
                className={styles.inputField}
                {...getFieldProps("category")}
              >
                <option value="">Choose a category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category.title}>
                    {category.title}
                  </option>
                ))}
              </select>
              {showError("category")}
            </div>
            <div className="flex flex-col text-sm mt-4">
              <span>Prices</span>
              <div className="flex gap-4">
                {SIZES.map((size, index) => (
                  <input
                    key={size}
                    type="number"
                    min="0"
                    step="0.01"
                    className="border-b-2 p-1 pl-0 w-full"
                    placeholder={size}
                    aria-label={`${size} price`}
                    {...getFieldProps(`prices[${index}]`)}
                  />
                ))}
              </div>
              {showError("prices")}
            </div>
            <div className="flex flex-col text-sm mt-4 w-full">
              <span>Extras</span>
              <div className="flex gap-6 w-full md:flex-nowrap flex-wrap">
                <input
                  type="text"
                  className="border-b-2 p-1 pl-0"
                  placeholder="item"
                  aria-label="Extra name"
                  value={extra.text}
                  onChange={(e) => setExtra({ ...extra, text: e.target.value })}
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="border-b-2 p-1 pl-0"
                  placeholder="price"
                  aria-label="Extra price"
                  value={extra.price}
                  onChange={(e) => setExtra({ ...extra, price: e.target.value })}
                />
                <button type="button" className="btn-primary ml-auto" onClick={addExtra}>
                  Add
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {values.extraOptions.map((item, index) => (
                  <button
                    type="button"
                    key={index}
                    title="Remove"
                    className="border border-orange-500 text-orange-500 p-1 rounded-xl text-xs"
                    onClick={() => removeExtra(index)}
                  >
                    {item.text} (${item.price}) ×
                  </button>
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="btn-primary !bg-success"
                  disabled={formik.isSubmitting}
                >
                  Create
                </button>
              </div>
            </div>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={close}
              aria-label="Close"
            >
              <GiCancel size={30} className="transition-all" />
            </button>
          </form>
        </div>
      </OutsideClickHandler>
    </div>
  );
};

export default AddProduct;
