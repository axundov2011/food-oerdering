"use client";

import React from 'react'
import Title from '../../ui/Title'
import Input from '../../form/Input'
import styles from './index.module.scss'
import { profileSchema, type ProfileValues } from '@/schema/profile'
import { useFormik, type FormikHelpers } from 'formik'
import axios from 'axios'
import { toast } from 'react-toastify'
import { getErrorMessage } from '@/util/getErrorMessage'
import type { User } from '@/types'

type Props = { user: User; onUpdate: (user: User) => void };

const Account = ({ user, onUpdate }: Props) => {
    const onSubmit = async (values: ProfileValues, actions: FormikHelpers<ProfileValues>) => {
        try {
          const res = await axios.put<User>(`/api/users/${user._id}`, values);
          // Saved values become the new starting point of the form
          actions.resetForm({ values });
          onUpdate(res.data);
          toast.success("Profile updated");
        } catch (err) {
          toast.error(getErrorMessage(err));
        }
      };

    const { values, errors, touched, handleSubmit, handleChange, handleBlur } =
       useFormik<ProfileValues>({
      initialValues: {
        fullName: user?.fullName || "",
        phoneNumber: user?.phoneNumber || "",
        email: user?.email || "",
        address:  user?.address || "",
        job: user?.job || "",
        bio: user?.bio || "",
      },
      onSubmit,
      validationSchema: profileSchema,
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
          placeholder: "Your Email Address",
          value: values.email,
          errorMessage: errors.email,
          touched: touched.email,
        },
        {
          id: "4",
          name: "address",
          type: "text",
          placeholder: "Your Address",
          value: values.address,
          errorMessage: errors.address,
          touched: touched.address,
        },
        {
          id: "5",
          name: "job",
          type: "text",
          placeholder: "Your Job",
          value: values.job,
          errorMessage: errors.job,
          touched: touched.job,
        },
        {
          id: "6",
          name: "bio",
          type: "text",
          placeholder: "Your Bio",
          value: values.bio,
          errorMessage: errors.bio,
          touched: touched.bio,
        },
      ];
    
  return (
    <div>
         <form className={styles.formContainer} onSubmit={handleSubmit}>
  <Title className={styles.title}>Account Settings</Title>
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
  <button  type="submit">Update</button>
</form>

    </div>
  )
}

export default Account