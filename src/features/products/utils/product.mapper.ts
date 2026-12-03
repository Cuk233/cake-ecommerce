import { formatThousandsIDR } from "@/lib/format";
import type {
  ProductBadgeType,
  ProductDetail,
  ProductSummary,
  RawProductDetail,
  RawProductSummary,
} from "../types/product.types";

const SEASONAL_HANDLES = new Set([
  "red-velvet-christmas-edition",
  "pistachio-raspberry-pie",
  "peach-oolong-cake",
]);

const BEST_SELLER_HANDLES = new Set([
  "red-velvet-cake",
  "old-fashioned-chocolate-cake",
  "ube-velvet-cake",
  "birthday-cake",
  "nutella-ferrero",
]);

const SURABAYA_ONLY_HANDLES = new Set(["milo-cake", "es-teler-cake"]);

function parseTruthiness(val: unknown): boolean {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") return val.toLowerCase() === "true";
  if (val && typeof val === "object" && "value" in val) {
    const inner = (val as { value?: unknown }).value;
    return inner === true || String(inner).toLowerCase() === "true";
  }
  return false;
}

export function isPackagingProduct(raw: RawProductSummary): boolean {
  if (parseTruthiness(raw.isPackaging)) {
    return true;
  }
  return false;
}

export function resolveProductBadge(
  handle: string,
  bestsellerRaw?: unknown,
  seasonalRaw?: unknown
): ProductBadgeType {
  if (parseTruthiness(bestsellerRaw)) return "BEST SELLER";
  if (parseTruthiness(seasonalRaw)) return "SEASONAL";
  if (SEASONAL_HANDLES.has(handle)) return "SEASONAL";
  if (BEST_SELLER_HANDLES.has(handle)) return "BEST SELLER";
  return null;
}

export function mapProductSummary(raw: RawProductSummary): ProductSummary {
  const rawPrice = raw.priceRange?.maxVariantPrice?.amount ?? "0";
  const priceAmount =
    typeof rawPrice === "number" ? rawPrice : Number.parseFloat(rawPrice) || 0;
  const currencyCode = raw.priceRange?.maxVariantPrice?.currencyCode ?? "IDR";
  const firstImage = raw.media?.nodes?.[0]?.previewImage;

  return {
    id: raw.id,
    title: raw.title,
    handle: raw.handle,
    priceAmount,
    priceFormatted: formatThousandsIDR(priceAmount),
    currencyCode,
    imageUrl: firstImage?.url ?? null,
    imageAlt: firstImage?.altText?.trim() || raw.title,
    badge: resolveProductBadge(raw.handle, raw.bestseller, raw.seasonal),
    surabayaOnly: SURABAYA_ONLY_HANDLES.has(raw.handle),
  };
}

export function mapProductDetail(
  raw: RawProductDetail,
  handle: string
): ProductDetail {
  const variants = (raw.variants?.nodes ?? []).map((v) => {
    const amount =
      typeof v.price.amount === "number"
        ? v.price.amount
        : Number.parseFloat(v.price.amount) || 0;
    return {
      id: v.id,
      title: v.title,
      availableForSale: Boolean(v.availableForSale),
      priceAmount: amount,
      priceFormatted: formatThousandsIDR(amount),
      currencyCode: v.price.currencyCode ?? "IDR",
      selectedOptions: v.selectedOptions ?? [],
    };
  });

  const options = raw.options ?? [];
  const hasMeaningfulOptions = options.some(
    (opt) =>
      !(
        opt.name.toLowerCase() === "title" &&
        opt.optionValues.length === 1 &&
        opt.optionValues[0]?.name.toLowerCase() === "default title"
      )
  );

  const images = (raw.images?.nodes ?? []).map((img) => ({
    id: img.id,
    url: img.url,
    width: img.width ?? 1000,
    height: img.height ?? 1000,
    alt: img.altText?.trim() || raw.title,
  }));

  return {
    id: raw.id,
    title: raw.title,
    handle,
    description:
      raw.description?.trim() ||
      "Handcrafted signature cake made fresh daily with premium ingredients.",
    badge: resolveProductBadge(handle, raw.bestseller, raw.seasonal),
    surabayaOnly: SURABAYA_ONLY_HANDLES.has(handle),
    images,
    options,
    variants,
    hasMeaningfulOptions,
  };
}
