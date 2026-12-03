import { Skeleton } from "@/components/ui/skeleton";
import type { ProductSummary } from "../types/product.types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: ProductSummary[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} priority={index < 4} />
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <ul aria-hidden className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i} className="flex flex-col gap-4">
          <Skeleton className="aspect-square w-full" />
          <div className="flex justify-between gap-4">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-6 w-10" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProductsEmptyState({ message }: { message?: string }) {
  return (
    <div className="border border-dashed border-[#bdbdbd] px-6 py-16 text-center">
      <p className="font-display text-2xl text-[#211d1f]">No cakes to show right now</p>
      <p className="mt-2 text-sm text-[#211d1f]/70">
        {message ?? "Our bakers are busy in the kitchen. Please check back in a little while."}
      </p>
    </div>
  );
}
