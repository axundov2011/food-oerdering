import * as Yup from "yup";

const price = Yup.number()
  .typeError("Price must be a number.")
  .required("Price is required.")
  .min(0, "Price cannot be negative.");

export const productSchema = Yup.object({
  title: Yup.string().required("Title is required.").max(60),
  desc: Yup.string().required("Description is required.").max(300),
  category: Yup.string().required("Category is required."),
  img: Yup.string()
    .required("Image is required.")
    .matches(
      /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/,
      "Image must be PNG, JPEG or WebP."
    ),
  prices: Yup.array().of(price).length(3, "Enter all three prices.").required(),
  extraOptions: Yup.array()
    .of(Yup.object({ text: Yup.string().required("Extra name is required."), price }))
    .default([]),
});

export type ProductValues = Yup.InferType<typeof productSchema>;
