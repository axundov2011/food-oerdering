import * as Yup from "yup";
import { SOCIAL_ICONS } from "@/util/constants";

export const footerSchema = Yup.object({
  location: Yup.string().required("Location is required."),
  email: Yup.string().required("Email is required.").email("Email is invalid."),
  phoneNumber: Yup.string()
    .required("Phone number is required.")
    .min(10, "Phone number must be at least 10 characters."),
  desc: Yup.string().required("Description is required."),
  day: Yup.string().required("Day is required."),
  time: Yup.string().required("Time is required."),
  socialMedia: Yup.array()
    .of(
      Yup.object({
        icon: Yup.string().oneOf(SOCIAL_ICONS).required(),
        // Only web links: blocks javascript: addresses
        link: Yup.string()
          .required()
          .matches(/^https?:\/\/\S+$/, "Link must start with http:// or https://"),
      })
    )
    .default([]),
});

export type FooterValues = Yup.InferType<typeof footerSchema>;
