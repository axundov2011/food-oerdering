"use client";

import { useFormik } from "formik";
import styles from "./login.module.scss";
import Title from "@/components/ui/Title";
import Input from "@/components/form/Input";
import Link from "next/link";
import { loginSchema, type LoginValues } from "@/schema/login";
import { getSession, signIn } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

// Errors that NextAuth puts in the address after a failed GitHub/Google login
const OAUTH_ERRORS: Record<string, string | undefined> = {
  OAuthAccountNotLinked: "This email is already registered. Log in the way you did before.",
  EmailRequired: "Your account has no email address that we can read.",
};

type Props = { from: string | null; error: string | null };

// from and error come from the address, read by the server page.
const Login = ({ from, error }: Props) => {
  const router = useRouter();

  useEffect(() => {
    if (error) {
      toast.error(OAUTH_ERRORS[error] ?? "Login failed. Please try again.", {
        toastId: "login-error",
      });
    }
  }, [error]);

  const onSubmit = async ({ email, password }: LoginValues) => {
    const res = await signIn("credentials", { redirect: false, email, password });
    if (!res?.ok || res.error) {
      toast.error(res?.error || "Login failed. Please try again.");
      return;
    }
    const session = await getSession();
    if (!session) {
      toast.error("Login failed. Please try again.");
      return;
    }
    router.push(from === "cart" ? "/cart" : `/profile/${session.user.id}`);
    // Pages rendered before the login must be rendered again for the new user
    router.refresh();
  };

  const { values, errors, touched, handleSubmit, handleChange, handleBlur } =
    useFormik<LoginValues>({
      initialValues: {
        email: "",
        password: "",
      },
      onSubmit,
      validationSchema: loginSchema,
    });

  const inputs = [
    {
      id: "1",
      name: "email",
      type: "email",
      placeholder: "Your email address",
      value: values.email,
      errors: errors.email,
      touched: touched.email,
    },
    {
      id: "2",
      name: "password",
      type: "password",
      placeholder: "Your password",
      value: values.password,
      errors: errors.password,
      touched: touched.password,
    },
    
  ];

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <Title className={styles.title}>Login</Title>
        <div className={styles.inputGroup}>
          {inputs.map((input) => (
            <Input
              key={input.id}
              {...input}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={input.placeholder}
              errorMessage={input.errors}
              touched={input.touched}
            />
          ))}
          <div className={styles.buttonGroup}>
            <button className={styles.btnPrimary} type="submit">Login</button>
            <button className={`${styles.btnPrimary} ${styles.btnSecondary}`} type="button" onClick={() =>
              // This page forwards signed-in users to their own profile
              signIn("github", { callbackUrl: from === "cart" ? "/cart" : "/auth/login/login" })
            }>
              <i className="fa-brands fa-github"></i> GITHUB
            </button>
            <Link href="/auth/register/register" className={styles.link}>
              <span>Dont have an account? Register</span>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
