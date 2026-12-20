"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Title from "../../ui/Title";
import styles from "./footer.module.scss";
import type { FooterData } from "@/types";

// Shown until the admin saves the footer for the first time
const DEFAULTS: FooterData = {
  location: "Location",
  phoneNumber: "+01 1234567890",
  email: "demo@gmail.com",
  desc: "Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with",
  day: "Everyday",
  time: "10.00 Am -10.00 Pm",
  socialMedia: [],
};

const Footer = () => {
  const [footer, setFooter] = useState<FooterData>(DEFAULTS);

  useEffect(() => {
    axios
      .get<FooterData | null>("/api/footer")
      .then((res) => res.data && setFooter(res.data))
      .catch(() => {}); // the defaults stay on the page
  }, []);

  return (
    <div className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <Title className={styles.title}>Contact Us</Title>
          <div className={styles.info}>
            <div>
              <i className="fa fa-map-marker"></i>
              <span>{footer.location}</span>
            </div>
            <div>
              <i className="fa fa-phone"></i>
              <span>Call {footer.phoneNumber}</span>
            </div>
            <div>
              <i className="fa fa-envelope"></i>
              <span>{footer.email}</span>
            </div>
          </div>
        </div>
        <div className={`${styles.section} ${styles.feane}`}>
          <Title className={styles.title}>Feane</Title>
          <p className={styles.text}>
            {footer.desc}
          </p>
          <div className={styles.socialLinks}>
            {footer.socialMedia.map(({ icon, link }) => (
              <a key={icon + link} href={link} target="_blank" rel="noopener noreferrer" aria-label={icon}>
                <i className={`fab fa-${icon}`}></i>
              </a>
            ))}
          </div>
        </div>
        <div className={styles.section}>
          <Title className={styles.title}>Opening Hours</Title>
          <div className={styles.info}>
            <div>
              <span>{footer.day}</span>
            </div>
            <div>
              <span>{footer.time}</span>
            </div>
          </div>
        </div>
      </div>
      <p className={styles.copyright}>
        © 2022 All Rights Reserved By Free Html Templates
      </p>
    </div>
  );
};

export default Footer;
