import { Storefront } from "@/components/storefront";
import { getActiveProducts } from "@/db/products";
import { dbConnectionStatus } from "@/db/connection-status";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, databaseStatus] = await Promise.all([
    getActiveProducts(),
    dbConnectionStatus(),
  ]);

  return (
    <Storefront
      products={products}
      databaseStatus={databaseStatus}
    />
  );
}
