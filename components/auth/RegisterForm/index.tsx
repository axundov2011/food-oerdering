"use client";

import { useFormik } from "formik";
import styles from "./register.module.scss";
import Title from "@/components/ui/Title";
import Input from "@/components/form/Input";
import { registerSchema, type RegisterValues } from "@/schema/register";
import Link from "next/link";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/util/getErrorMessage";

const Register = () => {
  const {push} = useRouter();
  const onSubmit = async (values: RegisterValues) => {
   try {
    await axios.post("/api/users/register",values);
    toast.success("User created successfully");
    push("/auth/login/login");
   } catch (error) {
    toast.error(getErrorMessage(error));
   }
  };
  

  const { values, errors, touched, handleSubmit, handleChange, handleBlur } =
    useFormik<RegisterValues>({
      initialValues: {
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      },
      onSubmit,
      validationSchema: registerSchema,
    });

    const inputs = [
      {
        id: "1",
        name: "fullName",
        type: "text",
        placeholder: "Your Full Name",
        value: values.fullName,
        errorMessage: errors.fullName,
        touched: touched.fullName,
      },
      {
        id: "2",
        name: "email",
        type: "email",
        placeholder: "Your email address",
        value: values.email,
        errorMessage: errors.email,
        touched: touched.email,
      },
     
      {
        id: "3",
        name: "password",
        type: "password",
        placeholder: "Your Password",
        value: values.password,
        errorMessage: errors.password,
        touched: touched.password,
      },
      {
        id: "4",
        name: "confirmPassword",
        type: "password",
        placeholder: "Your Password Again",
        value: values.confirmPassword,
        errorMessage: errors.confirmPassword,
        touched: touched.confirmPassword,
      },
      
     
     
    ];

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <Title className={styles.title}>Register</Title>
        <div className={styles.inputGroup}>
          {inputs.map((input) => (
            <Input
              key={input.id}
              {...input}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          ))}
          <div className={styles.buttonGroup}>
            <button className={styles.btnPrimary} type="submit">Register</button>
            <Link href="/auth/login/login" className={styles.link}>
              <span>Already have an account? Login</span>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Register;
