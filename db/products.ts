import type { Document, ObjectId } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";

export type StoreProduct = {
  storeId: "carensafe";
  sku: string;
  slug: string;
  name: string;
  detail: string;
  description: string;
  pricePaise: number;
  tag: string;
  variant: "lavender" | "mint" | "rose";
  count: string;
  active: boolean;
  sortOrder: number;
};

interface ProductDocument extends StoreProduct, Document {
  _id: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export async function getActiveProducts(): Promise<StoreProduct[]> {
  const db = await getMongoDb();
  const products = await db
    .collection<ProductDocument>("products")
    .find({ storeId: "carensafe", active: true })
    .sort({ sortOrder: 1, name: 1 })
    .toArray();

  return products.map((product) => ({
    storeId: product.storeId,
    sku: product.sku,
    slug: product.slug,
    name: product.name,
    detail: product.detail,
    description: product.description,
    pricePaise: product.pricePaise,
    tag: product.tag,
    variant: product.variant,
    count: product.count,
    active: product.active,
    sortOrder: product.sortOrder,
  }));
}
