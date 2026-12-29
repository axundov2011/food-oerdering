import type { ComponentProps } from "react";
import styles from "./input.module.scss"; // SCSS faylı import edilir

// Everything a normal <input> accepts, plus what Formik knows about the field
type Props = ComponentProps<"input"> & {
  errorMessage?: string;
  touched?: boolean;
};

const Input = ({ errorMessage, touched, placeholder, className = "", ...inputProps }: Props) => (
  <div className={styles["input-wrapper"]}>
    <label className={styles.label}>
      {/* placeholder=" ": lets the CSS see whether the field is empty, also when
          the browser filled it in and React does not know about it */}
      <input
        required
        {...inputProps}
        placeholder=" "
        className={`${styles.input} ${touched && errorMessage ? styles.error : styles.valid} ${className}`}
      />
      <span className={styles.placeholder}>{placeholder}</span>
    </label>
    {touched && <span className={styles["error-message"]}>{errorMessage}</span>}
  </div>
);

export default Input;
