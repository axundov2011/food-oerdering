"use client";

import React from 'react'
import Title from '../../ui/Title'
import Input from '../../form/Input'
import styles from './index.module.scss'
import { useFormik, type FormikHelpers } from 'formik'
import { newPasswordSchema, type NewPasswordValues } from '@/schema/newPassword'
import axios from 'axios'
import { toast } from 'react-toastify'
import { getErrorMessage } from '@/util/getErrorMessage'

const Password = () => {
    const onSubmit = async (values: NewPasswordValues, actions: FormikHelpers<NewPasswordValues>) => {
        try {
          await axios.put("/api/users/password", values);
          actions.resetForm();
          toast.success("Password changed");
        } catch (err) {
          toast.error(getErrorMessage(err));
        }
      };
    const { values, errors, touched, handleSubmit, handleChange, handleBlur } =
       useFormik<NewPasswordValues>({
      initialValues: {
        currentPassword: "",
        password: "",
        confirmPassword: "",
      },
      onSubmit,
      validationSchema: newPasswordSchema,
    });
    const inputs = [
        {
          id: "0",
          name: "currentPassword",
          type: "password",
          placeholder: "Your Current Password",
          value: values.currentPassword,
          errorMessage: errors.currentPassword,
          touched: touched.currentPassword,
        },
        {
          id: "1",
          name: "password",
          type: "password",
          placeholder: "Your New Password",
          value: values.password,
          errorMessage: errors.password,
          touched: touched.password,
        },
        {
          id: "2",
          name: "confirmPassword",
          type: "password",
          placeholder: "Your New Password Again",
          value: values.confirmPassword,
          errorMessage: errors.confirmPassword,
          touched: touched.confirmPassword,
        }
      ];
    
  return (
    <div>
         <form className={styles.formContainer} onSubmit={handleSubmit}>
  <Title className={styles.title}>Password</Title>
  <div className={styles.formGrid}>
    {inputs.map((input) => (
      <Input
        key={input.id}
        {...input}
        onBlur={handleBlur}
        onChange={handleChange}
      />
    ))}
  </div>
  <button type="submit">Update</button>
</form>

    </div>
  )
}

export default Password