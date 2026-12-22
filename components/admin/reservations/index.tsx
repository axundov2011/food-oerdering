"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Title from "@/components/ui/Title";
import styles from "@/components/ui/table.module.scss";
import { getErrorMessage } from "@/util/getErrorMessage";
import type { Reservation } from "@/types";

const Reservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    axios
      .get<Reservation[]>("/api/reservations")
      .then((res) => setReservations(res.data))
      .catch((err) => toast.error(getErrorMessage(err)));
  }, []);

  return (
    <div className={styles.cartTable}>
      <Title>Reservations</Title>
      <table>
        <thead>
          <tr>
            <th>date</th>
            <th>name</th>
            <th>persons</th>
            <th>phone</th>
            <th>email</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((item) => (
            <tr key={item._id}>
              {/* data-label: the column name shown where the row is a card */}
              <td data-label="DATE" className="whitespace-nowrap">{item.date.replace("T", " ")}</td>
              <td data-label="NAME" className={styles.breakable}>{item.fullName}</td>
              <td data-label="PERSONS">{item.persons}</td>
              <td data-label="PHONE">{item.phoneNumber}</td>
              <td data-label="EMAIL" className={styles.breakable}>{item.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reservations;
