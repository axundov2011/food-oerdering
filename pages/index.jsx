import Home from "@/components/Home";
import { getMenuProps } from "@/util/pageData";

export default function Index({ categoryList, productList }) {
  return <Home categoryList={categoryList} productList={productList} />;
}

export const getServerSideProps = async () => ({ props: await getMenuProps() });
