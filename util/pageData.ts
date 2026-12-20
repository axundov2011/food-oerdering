import Category from "@/models/Category";
import Product from "@/models/Product";
import dbConnect from "@/util/dbConnect";
import { toJSON } from "@/util/apiHandler";
import type { Category as CategoryData, Product as ProductData } from "@/types";

type MenuProps = { categoryList: CategoryData[]; productList: ProductData[] };

// Server only: what the menu needs, read straight from the database.
export const getMenuProps = async () => {
  await dbConnect();
  const [categoryList, productList] = await Promise.all([
    Category.find(),
    Product.find(),
  ]);
  return toJSON<MenuProps>({ categoryList, productList });
};
