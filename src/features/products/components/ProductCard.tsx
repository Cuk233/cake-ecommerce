import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ProductBadgeType, ProductSummary } from "../types/product.types";

export function ProductBadge({ badge, className }: { badge: NonNullable<ProductBadgeType>; className?: string }) {
  return (
    <div className={cn("absolute -right-2 top-4 z-10", className)}>
      <span className="relative block bg-primary px-2 py-1.5 text-xs font-medium leading-3 text-white">
        {badge}
      </span>
      <svg
        width="8"
        height="8"
        viewBox="0 0 8 8"
        fill="none"
        aria-hidden="true"
        className="absolute right-0 top-full"
      >
        <path d="M0 8L8 0H0V8Z" fill="#211D1F" />
      </svg>
    </div>
  );
}

export function ProductCard({ product, priority = false }: { product: ProductSummary; priority?: boolean }) {
  return (
    <article className="relative flex min-w-0 flex-col gap-4">
      <Link href={`/shop/${product.handle}`} className="group flex flex-col gap-4">
        <div className="relative aspect-square w-full overflow-hidden bg-[#e8e4dc]">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.imageAlt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : null}
        </div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold uppercase leading-6 text-[#211d1f]">{product.title}</h3>
          <p className="font-display text-xl uppercase leading-6 text-secondary">{product.priceFormatted}</p>
        </div>
        {product.surabayaOnly && (
          <p className="-mt-3 font-serif text-sm italic text-[#211d1f]/60">*Only available in Surabaya</p>
        )}
      </Link>
      {product.badge && <ProductBadge badge={product.badge} />}
    </article>
  );
}
