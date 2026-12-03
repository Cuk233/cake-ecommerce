import { ProductGridSkeleton } from "@/features/products/components/ProductGrid";
import { Skeleton } from "@/components/ui/skeleton";

export default function ShopLoading() {
  return (
    <section className="bg-paper-texture flex-1" aria-busy="true">
      <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-10 md:py-[60px]">
        <Skeleton className="h-8 w-80 max-w-full" />
        <Skeleton className="mb-12 mt-3 h-4 w-60" />
        <ProductGridSkeleton count={8} />
      </div>
    </section>
  );
}
