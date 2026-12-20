import { isValidObjectId } from "mongoose";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/products/ProductDetail";
import Product from "@/models/Product";
import { toJSON } from "@/util/apiHandler";
import dbConnect from "@/util/dbConnect";
import type { Product as ProductData } from "@/types";

// Read the product on every request, so that price changes show up at once.
export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: { id: string } }) {
  if (!isValidObjectId(params.id)) notFound();

  await dbConnect();
  const product = await Product.findById(params.id);
  if (!product) notFound();

  // key: switching to another product resets the chosen size and extras
  return <ProductDetail key={params.id} product={toJSON<ProductData>(product)} />;
}
