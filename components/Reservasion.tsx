"use client";

import React from "react";
import Input from "./form/Input";
import Title from "./ui/Title";
import { useFormik, type FormikHelpers } from "formik";
import axios from "axios";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/util/getErrorMessage";
import { reservationSchema, type ReservationValues } from "@/schema/reservationSchema";

// An empty number field holds "", not a number
type FormValues = Omit<ReservationValues, "persons"> & { persons: number | "" };

const Reservasion = () => {

  const onSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
    try {
      await axios.post("/api/reservations", values);
      toast.success("Your table is booked!");
      actions.resetForm();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const { values, errors, touched, isSubmitting, handleSubmit, handleChange, handleBlur } =
    useFormik<FormValues>({
      initialValues: {
        fullName: "",
        phoneNumber: "",
        email: "",
        persons: "",
        date: "",
      },
      onSubmit,
      validationSchema: reservationSchema,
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
      name: "phoneNumber",
      type: "tel",
      placeholder: "Your Phone Number",
      value: values.phoneNumber,
      errorMessage: errors.phoneNumber,
      touched: touched.phoneNumber,
    },
    {
      id: "3",
      name: "email",
      type: "email",
      placeholder: "Your email address",
      value: values.email,
      errorMessage: errors.email,
      touched: touched.email,
    },
    {
      id: "4",
      name: "persons",
      type: "number",
      placeholder: "How many persons",
      value: values.persons,
      errorMessage: errors.persons,
      touched: touched.persons,
    },
    {
      id: "5",
      name: "date",
      type: "datetime-local",
      placeholder: "Date and time",
      value: values.date,
      errorMessage: errors.date,
      touched: touched.date,
    },
  ];
  return (
    <div className="container mx-auto py-12">
      <Title className="text-[40px] mb-10">Book A Table</Title>
      <div className="flex justify-between flex-wrap-reverse gap-10">
        <form className="lg:flex-1 w-full" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-y-3">
            {inputs.map((formInput) => (
              <Input
                key={formInput.id}
                {...formInput}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            ))}
          </div>
          <button className="btn-primary mt-4" type="submit" disabled={isSubmitting}>
            BOOK NOW
          </button>
        </form>
        <div className="lg:flex-1 !h-[384px] w-full">
          <iframe
            title="Map: where we are"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d194473.5237684378!2d49.690150483102435!3d40.39447551124535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d6bd6211cf9%3A0x343f6b5e7ae56c6b!2zQmFrw7w!5e0!3m2!1str!2saz!4v1715722182844!5m2!1str!2saz"
            className="h-full w-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Reservasion;
