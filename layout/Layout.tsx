import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header";
import React, { type ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <React.Fragment>
      <Header />
      {children}
      <Footer />
    </React.Fragment>
  );
};

export default Layout;
