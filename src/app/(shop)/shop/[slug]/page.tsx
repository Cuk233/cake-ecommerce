import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug } from "@/features/products/api/products.server";
import { ProductDetailView } from "@/features/products/components/ProductDetailView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return { title: product?.title ?? "Cake not found" };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="bg-[#2f3915]">
        <ol className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-4 text-xs font-bold uppercase text-white md:px-10">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden>•</li>
          <li><Link href="/shop" className="hover:underline">Shop</Link></li>
          <li aria-hidden>•</li>
          <li aria-current="page" className="truncate">{product.title}</li>
        </ol>
      </nav>
      <ProductDetailView product={product} />
    </>
  );
}
