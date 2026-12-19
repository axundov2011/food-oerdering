import * as Yup from "yup";
import { MAX_QUANTITY } from "@/util/constants";

export const checkoutSchema = Yup.object({
  phoneNumber: Yup.string()
    .required("Phone number is required.")
    .min(10, "Phone number must be at least 10 characters."),
  address: Yup.string().required("Address is required.").max(300),
});

const objectId = Yup.string().matches(/^[a-f\d]{24}$/i, "Invalid id.").required();

// The client never sends prices: the server takes them from the database.
export const orderSchema = checkoutSchema.shape({
  items: Yup.array()
    .of(
      Yup.object({
        productId: objectId,
        size: Yup.number().integer().min(0).max(2).required(),
        extras: Yup.array().of(objectId).default([]),
        quantity: Yup.number().integer().min(1).max(MAX_QUANTITY).required(),
      })
    )
    .min(1, "Your cart is empty.")
    .max(50)
    .required("Your cart is empty."),
});

export type CheckoutValues = Yup.InferType<typeof checkoutSchema>;
export type OrderValues = Yup.InferType<typeof orderSchema>;
