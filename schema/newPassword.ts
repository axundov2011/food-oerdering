import * as Yup from "yup";

export const newPasswordSchema = Yup.object({
  currentPassword: Yup.string().required("Current password is required."),
  password: Yup.string()
    .required("Password is required.")
    .min(8, "Password must be at least 8 characters."),
  confirmPassword: Yup.string()
    .required("Confirm password is required.")
    .oneOf([Yup.ref("password")], "Passwords must match."),
});

export type NewPasswordValues = Yup.InferType<typeof newPasswordSchema>;
