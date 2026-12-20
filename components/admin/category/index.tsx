"use client";

import React, { useEffect, useState } from "react";
import styles from "./index.module.scss";
import Title from "@/components/ui/Title";
import Input from "@/components/form/Input";
import axios from "axios";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/util/getErrorMessage";
import type { Category as CategoryData } from "@/types";

const Category = () => {
  const [inputText, setInputText] = useState("");
  const [categories, setCategories] = useState<CategoryData[]>([]);

  useEffect(() => {
    axios
      .get<CategoryData[]>("/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => toast.error(getErrorMessage(err)));
  }, []);

  const createCategory = async () => {
    try {
      const res = await axios.post<CategoryData>("/api/categories", { title: inputText });
      setCategories((prev) => [...prev, res.data]);
      setInputText("");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    try {
      await axios.delete(`/api/categories/${id}`);
      setCategories((prev) => prev.filter((cat) => cat._id !== id));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div className={styles.container}>
      <Title>Category</Title>
      <section className={styles.categorySectionWrapper}>
        <Input
          placeholder="Add a new Category"
          onChange={(e) => setInputText(e.target.value)}
          value={inputText}
        />
        <button className="btn-primary" onClick={createCategory}>Add</button>
      </section>
      <div className={styles.categoryList}>
        <div className={styles.categoryLeft}>
          <ul>
            {categories.map((category) => (
              <li key={category._id} className={styles.categoryItem}>
                <span>{category.title}</span>
                <button
                  className="btn-primary !bg-danger"
                  onClick={() => handleDelete(category._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Category;
