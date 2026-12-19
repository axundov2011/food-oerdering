import * as Yup from "yup";

export const categorySchema = Yup.object({
  title: Yup.string().trim().required("Title is required.").max(60),
});

export type CategoryValues = Yup.InferType<typeof categorySchema>;
