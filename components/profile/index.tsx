"use client";

import { FaUserCircle } from "react-icons/fa";
import styles from "./index.module.scss";

import { useState } from "react";
import Account from "@/components/profile/account";
import Password from "@/components/profile/password";
import Order from "@/components/profile/order";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import type { User } from "@/types";

const Profile = ({ user: initialUser }: { user: User }) => {
    const [user, setUser] = useState(initialUser);
    const [tabs, setTabs] = useState(0);
    const router = useRouter();

    const handleSignOut = async () => {
      if (!confirm("Are you sure want to sign out?")) return;
      await signOut({ redirect: false });
      router.push("/auth/login/login");
      // Pages rendered for the signed-in user must not be shown from the cache
      router.refresh();
    };

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <div className={styles.profileHeader}>
          <FaUserCircle size={100} />
          <b>{user.fullName}</b>
        </div>
        <ul className={styles.menu}>
          <li className={styles.menuItem} onClick={() => setTabs(0)}>
            <i className="fa fa-home"></i>
            <button>Account</button>
          </li>
          <li className={styles.menuItem} onClick={() => setTabs(1)}>
            <i className="fa fa-key"></i>
            <button>Password</button>
          </li>
          <li className={styles.menuItem} onClick={() => setTabs(2)}>
            <i className="fa fa-motorcycle"></i>
            <button>Orders</button>
          </li>
          <li className={styles.menuItem} onClick={handleSignOut}>
            <i className="fa fa-sign-out"></i>
            <button>Exit</button>
          </li>
        </ul>
      </div>
      <div className={styles.content}>
      {tabs === 0 && (
         <Account user={user} onUpdate={setUser} />
      )}
      {tabs === 1 && (
        <Password/>
      )}
      {tabs === 2 && (
        <Order/>
      )}
      </div>
    </div>
  );
};

export default Profile;
