import Home from "@/components/Home";
import { getMenuProps } from "@/util/pageData";

// Read the menu on every request, so that new products show up at once.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { categoryList, productList } = await getMenuProps();

  return <Home categoryList={categoryList} productList={productList} />;
}
