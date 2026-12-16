import { useFormik } from "formik";
import styles from "./login.module.scss";
import Title from "@/components/ui/Title";
import Input from "@/components/form/Input";
import Link from "next/link";
import { loginSchema } from "@/schema/login";
import { getSession, signIn } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import { getUserId } from "@/util/auth";

// Errors that NextAuth puts in the address after a failed GitHub/Google login
const OAUTH_ERRORS = {
  OAuthAccountNotLinked: "This email is already registered. Log in the way you did before.",
  EmailRequired: "Your account has no email address that we can read.",
};

const Login = () => {
  const { push, query } = useRouter();

  useEffect(() => {
    if (query.error) {
      toast.error(OAUTH_ERRORS[query.error] ?? "Login failed. Please try again.", {
        toastId: "login-error",
      });
    }
  }, [query.error]);

  const onSubmit = async ({ email, password }) => {
    const res = await signIn("credentials", { redirect: false, email, password });
    if (!res?.ok || res.error) {
      toast.error(res?.error || "Login failed. Please try again.");
      return;
    }
    const session = await getSession();
    push(query.from === "cart" ? "/cart" : `/profile/${session.user.id}`);
  };

  const { values, errors, touched, handleSubmit, handleChange, handleBlur } =
    useFormik({
      initialValues: {
        email: "",
        password: "",
      },
      onSubmit,
      validationSchema: loginSchema,
    });

  const inputs = [
    {
      id: 1,
      name: "email",
      type: "email",
      placeholder: "Your email address",
      value: values.email,
      errors: errors.email,
      touched: touched.email,
    },
    {
      id: 2,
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
              signIn("github", { callbackUrl: query.from === "cart" ? "/cart" : "/auth/login/login" })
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


export const getServerSideProps = async ({ req, res, query }) => {
  const userId = await getUserId(req, res);
  if (userId) {
    const destination = query.from === "cart" ? "/cart" : `/profile/${userId}`;
    return { redirect: { destination, permanent: false } };
  }
  return { props: {} };
};

export default Login;
