import nextEnv from "@next/env";
import { MongoClient } from "mongodb";
import products from "../db/catalog-seed.json" with { type: "json" };

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Set MONGODB_URI before seeding the product catalog.");
}

const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db();
  const collection = db.collection("products");
  const now = new Date();

  await collection.createIndex(
    { slug: 1 },
    { unique: true, partialFilterExpression: { slug: { $type: "string" } } },
  );
  const indexes = await collection.listIndexes().toArray();
  const hasUniqueSkuIndex = indexes.some(
    (index) => index.key.sku === 1 && index.unique === true,
  );
  if (!hasUniqueSkuIndex) {
    await collection.createIndex(
      { sku: 1 },
      { unique: true, partialFilterExpression: { sku: { $type: "string" } } },
    );
  }
  await collection.bulkWrite(
    products.map((product) => ({
      updateOne: {
        filter: { storeId: product.storeId, slug: product.slug },
        update: {
          $setOnInsert: {
            ...product,
            createdAt: now,
            updatedAt: now,
          },
        },
        upsert: true,
      },
    })),
    { ordered: true },
  );

  console.info("Starter product catalog is ready.");
} finally {
  await client.close();
}
