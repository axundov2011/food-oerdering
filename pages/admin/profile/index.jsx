import styles from "./index.module.scss";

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
import { useRouter } from "next/router";
import AddProduct from "@/components/admin/addProduct";
import { isAdmin } from "@/util/auth";
import { getErrorMessage } from "@/util/getErrorMessage";


const Profile = () => {
    const [tabs, setTabs] = useState(0)
    const {push} = useRouter()
    const [addPorductModal, setAddPorductModal] = useState(false)
    const [productsVersion, setProductsVersion] = useState(0)
    const closeAdminAccount = async () => {
      try {
        if(confirm("Are you sure want to close your Admin Account?")){
          const res = await axios.put("/api/admin")
          if(res.status === 200){
            push("/admin");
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
          <RiAdminFill
            className={styles["admin-icon"]}
          />
          <b>Admin</b>
        </div>
        <ul className={styles.menu}>
          <li className={styles.menuItem} onClick={() => setTabs(0)}>
            <GiForkKnifeSpoon className="fa fa-home" />
            <button>Products</button>
          </li>
          <li className={styles.menuItem} onClick={() => setTabs(1)}>
            <i className="fa fa-motorcycle"></i>
            <button>Orders</button>
          </li>
          <li className={styles.menuItem} onClick={() => setTabs(2)}>
            <BiCategory className="fa fa-key" />
            <button>Category</button>
          </li>
          <li className={styles.menuItem} onClick={() => setTabs(3)}>
            <MdTableRestaurant className="fa fa-key" />
            <button>Reservations</button>
          </li>
          <li className={styles.menuItem} onClick={() => setTabs(4)}>
            <RiContactsBook2Line className="fa fa-key" />
            <button>Footer</button>
          </li>
          
          <li className={styles.menuItem} onClick={closeAdminAccount}>
            <i className="fa fa-sign-out"></i>
            <button>Exit</button>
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
          className={styles.button}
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

export const getServerSideProps = async ({ req }) => {
  if (!isAdmin(req)) {
    return { redirect: { destination: "/admin", permanent: false } };
  }
  return { props: {} };
};

export default Profile;
