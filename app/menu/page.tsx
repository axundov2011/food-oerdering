import MenuWrappers from "@/components/products/meniwrapper";
import { getMenuProps } from "@/util/pageData";

// Read the menu on every request, so that new products show up at once.
export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const { categoryList, productList } = await getMenuProps();

  return (
    <div className="pt-10">
      <MenuWrappers categoryList={categoryList} productList={productList} />
    </div>
  );
}
