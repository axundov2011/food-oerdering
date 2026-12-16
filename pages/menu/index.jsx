import MenuWrappers from "@/components/products/meniwrapper";
import { getMenuProps } from "@/util/pageData";
import React from "react";

const Menu = ({ categoryList, productList }) => {
  return (
    <div className="pt-10">
      <MenuWrappers categoryList={categoryList} productList={productList} />
    </div>
  );
};

export default Menu;

export const getServerSideProps = async () => ({ props: await getMenuProps() });
