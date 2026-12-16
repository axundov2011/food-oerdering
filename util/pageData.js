import Category from "@/models/Category";
import Product from "@/models/Product";
import dbConnect from "@/util/dbConnect";
import { toJSON } from "@/util/apiHandler";

// Server only: what the menu needs, read straight from the database.
export const getMenuProps = async () => {
  await dbConnect();
  const [categoryList, productList] = await Promise.all([
    Category.find(),
    Product.find(),
  ]);
  return toJSON({ categoryList, productList });
};
