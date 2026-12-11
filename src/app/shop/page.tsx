import React from "react";
import { getAllProducts } from "@/lib/catalog";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata = {
  title: "Бүх бараа",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string; brand?: string; age?: string; q?: string }>;
}) {
  const params = await searchParams;
  const products = getAllProducts();

  return (
    <ShopCatalogClient
      products={products}
      initialCollection={params.collection}
      initialBrand={params.brand}
      initialAge={params.age}
      initialQuery={params.q}
    />
  );
}
