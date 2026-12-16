import { FaUserCircle } from "react-icons/fa";
import styles from "./index.module.scss";

import { useState } from "react";
import Account from "@/components/profile/account";
import Password from "@/components/profile/password";
import Order from "../../components/profile/order/index";
import { useRouter } from "next/router";
import { signOut } from "next-auth/react";
import User from "@/models/User";
import dbConnect from "@/util/dbConnect";
import { toJSON } from "@/util/apiHandler";
import { getUserId } from "@/util/auth";

const Profile = ({ user: initialUser }) => {
    const [user, setUser] = useState(initialUser);
    const [tabs, setTabs] = useState(0);
    const { push } = useRouter();

    const handleSignOut = async () => {
      if (!confirm("Are you sure want to sign out?")) return;
      await signOut({ redirect: false });
      push("/auth/login/login");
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

export const getServerSideProps = async ({ req, res, params }) => {
  const userId = await getUserId(req, res);
  if (!userId) {
    return { redirect: { destination: "/auth/login/login", permanent: false } };
  }
  // Everybody sees only their own profile
  if (params.id !== userId) {
    return { redirect: { destination: `/profile/${userId}`, permanent: false } };
  }

  await dbConnect();
  const user = await User.findById(userId);
  if (!user) return { notFound: true };
  return { props: { user: toJSON(user) } };
};

export default Profile;
