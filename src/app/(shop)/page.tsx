import { Suspense } from "react";
import Link from "next/link";
import { HeroSection, UnionMadeSection, GroupOrderSection } from "@/components/layout/HomeSections";
import {
  ProductGrid,
  ProductGridSkeleton,
  ProductsEmptyState,
} from "@/features/products/components/ProductGrid";
import { getFeaturedHomeProducts } from "@/features/products/api/products.server";

async function FeaturedProducts() {
  let products: Awaited<ReturnType<typeof getFeaturedHomeProducts>> = [];
  let failed = false;
  try {
    products = await getFeaturedHomeProducts();
  } catch {
    failed = true;
  }

  if (failed) {
    return <ProductsEmptyState message="We couldn't load our cakes. Please refresh in a moment." />;
  }
  if (products.length === 0) {
    return <ProductsEmptyState />;
  }
  return <ProductGrid products={products} />;
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section aria-labelledby="signature-title" className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-10 md:py-[80px]">
        <div className="mb-6 flex items-center justify-between gap-6">
          <h2 id="signature-title" className="text-2xl font-bold uppercase md:text-[30px] md:leading-10">
            Our signature cakes
          </h2>
          <Link href="/shop" className="text-sm font-bold uppercase text-primary hover:underline underline-offset-4">
            Shop now
          </Link>
        </div>
        <Suspense fallback={<ProductGridSkeleton />}>
          <FeaturedProducts />
        </Suspense>
      </section>
      <UnionMadeSection />
      <GroupOrderSection />
    </>
  );
}
