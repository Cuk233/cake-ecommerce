import type { Metadata } from "next";
import {
  ProductGrid,
  ProductsEmptyState,
} from "@/features/products/components/ProductGrid";
import { getCatalogProducts } from "@/features/products/api/products.server";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse Union Bakery's handcrafted signature cakes.",
};

export default async function ShopPage() {
  let products: Awaited<ReturnType<typeof getCatalogProducts>> = [];
  let failed = false;
  try {
    products = await getCatalogProducts();
  } catch {
    failed = true;
  }

  return (
    <section aria-labelledby="shop-title" className="bg-paper-texture flex-1">
      <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-10 md:py-[60px]">
        <h1 id="shop-title" className="text-2xl font-bold uppercase md:text-[30px] md:leading-10">
          Handcrafted signature cakes
        </h1>
        <p className="mb-10 mt-1 font-serif text-sm italic text-[#211d1f]/60 md:mb-12">
          *All prices shown are in thousands of rupiah
        </p>
        {failed ? (
          <ProductsEmptyState message="We couldn't load our cakes. Please refresh in a moment." />
        ) : products.length === 0 ? (
          <ProductsEmptyState />
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </section>
  );
}
