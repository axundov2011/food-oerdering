"use client";

import styles from "@/components/ui/panel.module.scss";
import panelStyles from "./index.module.scss";

import { useState } from "react";
import Orders from "@/components/admin/orders";
import Reservations from "@/components/admin/reservations";
import { RiAdminFill } from "react-icons/ri";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { BiCategory } from "react-icons/bi";
import { MdTableRestaurant } from "react-icons/md";
import { RiContactsBook2Line } from "react-icons/ri";

import Poruducts from "@/components/admin/products";
import Category from "@/components/admin/category";
import Footer from "@/components/admin/footer";
import { toast } from "react-toastify";
import axios from "axios";
import { useRouter } from "next/navigation";
import AddProduct from "@/components/admin/addProduct";
import { getErrorMessage } from "@/util/getErrorMessage";


const TABS = [
  { text: "Products", icon: <GiForkKnifeSpoon /> },
  { text: "Orders", icon: <i className="fa fa-motorcycle" aria-hidden="true"></i> },
  { text: "Category", icon: <BiCategory /> },
  { text: "Reservations", icon: <MdTableRestaurant /> },
  { text: "Footer", icon: <RiContactsBook2Line /> },
];

const Profile = () => {
    const [tabs, setTabs] = useState(0)
    const router = useRouter()
    const [addPorductModal, setAddPorductModal] = useState(false)
    const [productsVersion, setProductsVersion] = useState(0)
    const closeAdminAccount = async () => {
      try {
        if(confirm("Are you sure want to close your Admin Account?")){
          const res = await axios.put("/api/admin")
          if(res.status === 200){
            router.push("/admin");
            // Admin pages must not be shown from the cache after logging out
            router.refresh();
            toast.success("Admin Account Closed!");
          }
        } 
      } catch (error) {
        toast.error(getErrorMessage(error))
      }
    }

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <div className={styles.profileHeader}>
          <RiAdminFill />
          <b>Admin</b>
        </div>
        <ul className={`${styles.menu} ${styles.threeInRow}`}>
          {/* The click is on the button, so Tab, Enter and Space work too */}
          {TABS.map(({ text, icon }, index) => (
            <li key={text}>
              <button
                type="button"
                className={`${styles.menuItem} ${index === tabs ? styles.active : ""}`}
                aria-current={index === tabs}
                onClick={() => setTabs(index)}
              >
                {icon}
                {text}
              </button>
            </li>
          ))}
          <li>
            <button type="button" className={styles.menuItem} onClick={closeAdminAccount}>
              <i className="fa fa-sign-out" aria-hidden="true"></i>
              Exit
            </button>
          </li>
        </ul>
      </div>
      <div className={styles.content}>
    
      {tabs === 0 && <Poruducts key={productsVersion} />}
      {tabs === 1 && <Orders/>}
      {tabs === 2 && <Category/>}
      {tabs === 3 && <Reservations/>}
      {tabs === 4 && <Footer/>}
      {addPorductModal && (
        <AddProduct
          setAddPorductModal={setAddPorductModal}
          // A new key makes the product list load again
          onCreated={() => setProductsVersion((version) => version + 1)}
        />
      )}
      {tabs === 0 && (
        <button
          className={panelStyles.addButton}
          onClick={() => setAddPorductModal(true)}
          aria-label="Add a new product"
        >
          +
        </button>
      )}
      </div>
    </div>
  );
};

export default Profile;
