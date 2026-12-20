"use client";

import React, { useState, type ComponentProps } from "react";
import styles from "./input.module.scss"; // SCSS faylı import edilir

// Bu tiplərdə brauzer öz formatını göstərir, placeholder üstünə düşməməlidir
const DATE_TYPES = ["date", "time", "datetime-local"];

// Everything a normal <input> accepts, plus what Formik knows about the field
type Props = ComponentProps<"input"> & {
  errorMessage?: string;
  touched?: boolean;
};

const Input = ({ type, errorMessage, touched, placeholder, onBlur, ...formProps }: Props) => {
  const [isFocused, setIsFocused] = useState(false);

  // Formik number sahələrində rəqəm qaytarır, ona görə length yox, boşluq yoxlanılır
  const hasValue = formProps.value !== undefined && formProps.value !== "";
  const isActive = isFocused || hasValue || DATE_TYPES.includes(type ?? "");

  return (
    <div className={styles["input-wrapper"]}>
      <label className={styles.label}>
        <input
          type={type}
          className={`${styles.input} ${touched && errorMessage ? styles.error : styles.valid}`}
          required
          {...formProps}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
        />
        <span className={`${styles.placeholder} ${isActive ? styles.active : ""}`}>
          {placeholder}
        </span>
      </label>
      {touched && <span className={styles["error-message"]}>{errorMessage}</span>}
    </div>
  );
};

export default Input;
