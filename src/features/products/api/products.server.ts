import { natronFetch } from "@/lib/natron-fetch";
import type {
  ProductDetail,
  ProductSummary,
  RawProductDetail,
  RawProductSummary,
} from "../types/product.types";
import {
  isPackagingProduct,
  mapProductDetail,
  mapProductSummary,
} from "../utils/product.mapper";

export async function getCatalogProducts(): Promise<ProductSummary[]> {
  const rawProducts = await natronFetch<RawProductSummary[]>("/all-products", {
    revalidate: 60,
  });

  return (rawProducts ?? [])
    .filter((item) => !isPackagingProduct(item))
    .map(mapProductSummary);
}

export async function getFeaturedHomeProducts(): Promise<ProductSummary[]> {
  const products = await getCatalogProducts();
  return products.slice(0, 4);
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDetail | null> {
  try {
    const rawDetail = await natronFetch<RawProductDetail>(
      `/product/${encodeURIComponent(slug)}`,
      { revalidate: 60 }
    );
    if (!rawDetail || !rawDetail.id) {
      return null;
    }
    return mapProductDetail(rawDetail, slug);
  } catch {
    return null;
  }
}
