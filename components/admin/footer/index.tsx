"use client";

import Input from "@/components/form/Input";
import React, { useEffect, useState } from "react";
import styles from "./index.module.scss";
import { MdDelete } from "react-icons/md";
import Title from "@/components/ui/Title";
import { useFormik } from "formik";
import axios from "axios";
import { toast } from "react-toastify";
import { footerSchema, type FooterValues } from "@/schema/footer";
import { SOCIAL_ICONS } from "@/util/constants";
import { getErrorMessage } from "@/util/getErrorMessage";

type TextField = {
  name: Exclude<keyof FooterValues, "socialMedia">;
  type: string;
  placeholder: string;
};

const FIELDS: TextField[] = [
  { name: "location", type: "text", placeholder: "Your Location" },
  { name: "email", type: "email", placeholder: "Your Email" },
  { name: "phoneNumber", type: "tel", placeholder: "Your Phone number" },
  { name: "desc", type: "text", placeholder: "Write a Description" },
  { name: "day", type: "text", placeholder: "Days, e.g. Everyday" },
  { name: "time", type: "text", placeholder: "Hours, e.g. 10:00 - 22:00" },
];

const EMPTY: FooterValues = {
  location: "",
  email: "",
  phoneNumber: "",
  desc: "",
  day: "",
  time: "",
  socialMedia: [],
};

const Footer = () => {
  const [initialValues, setInitialValues] = useState(EMPTY);
  const [link, setLink] = useState("https://");
  const [iconName, setIconName] = useState("");

  useEffect(() => {
    axios
      .get<FooterValues | null>("/api/footer")
      .then((res) => res.data && setInitialValues({ ...EMPTY, ...res.data }))
      .catch((err) => toast.error(getErrorMessage(err)));
  }, []);

  const { values, errors, touched, handleSubmit, handleChange, handleBlur, setFieldValue } =
    useFormik<FooterValues>({
      initialValues,
      enableReinitialize: true,
      validationSchema: footerSchema,
      onSubmit: async (values) => {
        try {
          await axios.put("/api/footer", values);
          toast.success("Footer updated");
        } catch (err) {
          toast.error(getErrorMessage(err));
        }
      },
    });

  const addIcon = () => {
    const typed = iconName.trim().toLowerCase();
    // find() returns one of the known names, so its type is exact too
    const icon = SOCIAL_ICONS.find((name) => name === typed);
    if (!icon) {
      toast.error(`Icon must be one of: ${SOCIAL_ICONS.join(", ")}`);
      return;
    }
    if (!/^https?:\/\/\S+$/.test(link)) {
      toast.error("Enter a full link, starting with https://");
      return;
    }
    setFieldValue("socialMedia", [...values.socialMedia, { icon, link }]);
    setIconName("");
    setLink("https://");
  };

  const deleteIcon = (index: number) =>
    setFieldValue("socialMedia", values.socialMedia.filter((_, i) => i !== index));

  return (
    <form className={styles.footerSectionWrapper} onSubmit={handleSubmit} noValidate>
      <Title>Footer</Title>
      <div className={styles.footerWrapper}>
        {FIELDS.map((field) => (
          <Input
            key={field.name}
            {...field}
            value={values[field.name]}
            errorMessage={errors[field.name]}
            touched={touched[field.name]}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ))}
      </div>

      <div className={styles.footerAddLink}>
        <div className={styles.inputGroup}>
          <Input
            onChange={(e) => setLink(e.target.value)}
            value={link}
            type="text"
            placeholder="Link Address"
          />
          <Input
            onChange={(e) => setIconName(e.target.value)}
            value={iconName}
            type="text"
            placeholder="Icon Name"
          />
          <button type="button" className="btn-primary" onClick={addIcon}>Add</button>
        </div>
        <div className={styles.iconWrapper}>
          {values.socialMedia.map((item, index) => (
            <div className={styles.iconItem} key={index} title={item.link}>
              <i className={`fab fa-${item.icon}`}></i>
              <button type="button" onClick={() => deleteIcon(index)} aria-label={`Delete ${item.icon}`}>
                <MdDelete className={styles.delete} />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.updateWrapper}>
        <button type="submit" className="btn-primary">Update</button>
      </div>
    </form>
  );
};

export default Footer;
