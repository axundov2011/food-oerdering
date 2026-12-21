"use client";

import { useEffect, useState } from "react";
import React from "react";
import styles from "./index.module.scss";
import Logo from "../../ui/Logo";
import { FaUserAlt, FaShoppingCart, FaSearch } from "react-icons/fa";
import { GiHamburgerMenu, GiCancel } from "react-icons/gi";
import { usePathname } from "next/navigation";
import Search from "../../ui/Search";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";

const LINKS = [
  { href: "/", text: "Home" },
  { href: "/menu", text: "Menu" },
  { href: "/about", text: "About" },
  { href: "/reservation", text: "Book Table" },
];

// Same width as "min-width: 640px" in index.module.scss: from here the menu is a row
const WIDE_SCREEN = "(min-width: 640px)";

const Header = () => {
  const [isSearchModal, setIsSearchModal] = useState(false);
  const [isMenuModal, setIsMenuModal] = useState(false);
  const pathname = usePathname();
  const cart = useAppSelector((state) => state.cart);
  const count = cart.products.reduce((sum, item) => sum + item.quantity, 0);
  const closeMenu = () => setIsMenuModal(false);

  // While the phone menu is open: the page behind it does not scroll,
  // Esc closes it, and turning the phone to a wide screen closes it too.
  useEffect(() => {
    if (!isMenuModal) return;
    const wide = window.matchMedia(WIDE_SCREEN);
    if (wide.matches) {
      setIsMenuModal(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuModal(false);
    };
    const onResize = () => {
      if (wide.matches) setIsMenuModal(false);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onResize);
    };
  }, [isMenuModal]);

  return (
    <div
      className={`${styles.header} ${
        pathname === "/" ? styles.transparent : styles.secondary
      }`}
    >
      <div className={styles.container}>
        <Logo />

        <nav id="main-menu" className={`${isMenuModal ? styles.active : ""}`}>
          <ul>
            {LINKS.map(({ href, text }) => (
              <li key={href}>
                <Link href={href} onClick={closeMenu}>
                  {text}
                </Link>
              </li>
            ))}
          </ul>

          {isMenuModal && (
            <button
              className={styles["close-menu"]}
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <GiCancel size={25} />
            </button>
          )}
        </nav>

        <div className={styles.icons}>
          <Link href="/auth/login/login" aria-label="Account">
            <FaUserAlt />
          </Link>
          <Link href="/cart" aria-label={`Cart, ${count} items`}>
            <span className={styles["cart-icon"]}>
              <FaShoppingCart />
              <span className={styles["cart-badge"]}>{count}</span>
            </span>
          </Link>
          <button onClick={() => setIsSearchModal(true)} aria-label="Search">
            <FaSearch />
          </button>
          <Link href="/menu" className={`btn-primary ${styles["order-button"]}`}>
            Order Online
          </Link>
          <button
            className={styles["menu-button"]}
            onClick={() => setIsMenuModal(true)}
            aria-label="Open menu"
            aria-controls="main-menu"
            aria-expanded={isMenuModal}
          >
            <GiHamburgerMenu />
          </button>
        </div>
      </div>

      {isSearchModal && <Search setIsSearchModal={setIsSearchModal} />}
    </div>
  );
};

export default Header;
