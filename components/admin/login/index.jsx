"use client";

import { useFormik } from "formik";
import styles from "./index.module.scss";
import Title from "@/components/ui/Title";
import Input from "@/components/form/Input";
import Link from "next/link";
import { adminSchema } from "@/schema/admin";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import axios from "axios";

const Login = () => {

  const router = useRouter();
  const onSubmit = async (values, actions) => {
    try {
      const res = await axios.post("/api/admin", values);
      
      if (res.status === 200) {
        actions.resetForm();
        toast.success("Admin  Login successful");
        router.push("/admin/profile");
        // The admin pages are rendered again, now with the admin cookie
        router.refresh();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "An unexpected error occurred.");
    }
  };
  

  const { values, errors, touched, handleSubmit, handleChange, handleBlur } =
    useFormik({
      initialValues: {
        username: "",
        password: "",
      },
      onSubmit: onSubmit,
      validationSchema: adminSchema,
    });

  const inputs = [
    {
      id: 1,
      name: "username",
      type: "text",
      placeholder: "Your userName",
      value: values.username,
      errorMessage: errors.username,
      touched: touched.username,
    },
    {
      id: 2,
      name: "password",
      type: "password",
      placeholder: "Your password",
      value: values.password,
      errorMessage: errors.password,
      touched: touched.password,
    },
  ];

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <Title className={styles.title}>Admin Login</Title>
        <div className={styles.inputGroup}>
          {inputs.map((input) => (
            <Input
              className={styles.input}
              key={input.id}
              {...input}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={input.placeholder}
              errorMessage={input.errorMessage}
              touched={input.touched}
            />
          ))}
          <div className={styles.buttonGroup} >
            <button className={styles.btnPrimary} type="submit">
               Login
            </button>
            <Link href="/" className={styles.link}>
              <span>Home Page</span>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
  