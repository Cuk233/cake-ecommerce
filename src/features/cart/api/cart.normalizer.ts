import { formatThousandsIDR } from "@/lib/format";
import type { Cart, CartLineItem } from "../types/cart.types";

interface RawCartAttribute {
  key: string;
  value: string | null;
}

interface RawCartLineNode {
  id: string;
  quantity: number;
  attributes?: RawCartAttribute[];
  merchandise: {
    id: string;
    title: string;
    availableForSale: boolean;
    price: {
      amount: string | number;
      currencyCode: string;
    };
    product: {
      title: string;
    };
    image?: {
      url?: string;
    } | null;
  };
}

interface RawShopifyCart {
  id: string;
  buyerIdentity?: {
    customer?: {
      email?: string | null;
      firstName?: string | null;
      lastName?: string | null;
    } | null;
  } | null;
  lines?: {
    nodes?: RawCartLineNode[];
  };
  cost?: {
    subtotalAmount?: {
      amount: string | number;
      currencyCode: string;
    };
  };
}

type RawCartEnvelope =
  | RawShopifyCart
  | { cart?: RawShopifyCart | null }
  | { cartLinesUpdate?: { cart?: RawShopifyCart | null } }
  | null
  | undefined;

function extractRawCart(payload: RawCartEnvelope): RawShopifyCart | null {
  if (!payload || typeof payload !== "object") {
    return null;
  }
  if ("cartLinesUpdate" in payload && payload.cartLinesUpdate) {
    return payload.cartLinesUpdate.cart ?? null;
  }
  if ("cart" in payload) {
    return payload.cart ?? null;
  }
  if ("id" in payload && typeof payload.id === "string") {
    return payload;
  }
  return null;
}

function buildLineSubtitle(
  variantTitle: string,
  cakeWording: string,
  greetingWording: string
): string {
  const cleanVariant =
    variantTitle.toLowerCase() === "default title"
      ? ""
      : /^\d+$/.test(variantTitle.trim())
        ? `${variantTitle.trim()}cm`
        : variantTitle.trim();

  const extras: string[] = [];
  if (cakeWording.trim()) extras.push("cake wording");
  if (greetingWording.trim()) extras.push("greeting card");

  if (cleanVariant && extras.length > 0) {
    return `${cleanVariant} with ${extras.join(" & ")}`;
  }
  if (cleanVariant) {
    return cleanVariant;
  }
  if (extras.length > 0) {
    return `With ${extras.join(" & ")}`;
  }
  return "Standard";
}

export function normalizeCartResponse(payload: unknown): Cart | null {
  const raw = extractRawCart(payload as RawCartEnvelope);
  if (!raw || !raw.id) {
    return null;
  }

  const lines: CartLineItem[] = (raw.lines?.nodes ?? []).map((node) => {
    const attrs = node.attributes ?? [];
    const cakeWording =
      attrs.find((a) => a.key.toLowerCase() === "cake wording")?.value ?? "";
    const greetingWording =
      attrs.find((a) => a.key.toLowerCase() === "greetings")?.value ?? "";

    const rawPrice = node.merchandise?.price?.amount ?? 0;
    const unitPrice =
      typeof rawPrice === "number" ? rawPrice : Number.parseFloat(rawPrice) || 0;
    const lineTotal = unitPrice * node.quantity;
    const currencyCode = node.merchandise?.price?.currencyCode ?? "IDR";
    const variantTitle = node.merchandise?.title ?? "";

    return {
      id: node.id,
      quantity: node.quantity,
      variantId: node.merchandise?.id ?? "",
      variantTitle,
      productTitle: node.merchandise?.product?.title ?? "Cake",
      availableForSale: Boolean(node.merchandise?.availableForSale),
      unitPrice,
      unitPriceFormatted: formatThousandsIDR(unitPrice),
      lineTotal,
      lineTotalFormatted: formatThousandsIDR(lineTotal),
      currencyCode,
      imageUrl: node.merchandise?.image?.url ?? null,
      cakeWording,
      greetingWording,
      subtitle: buildLineSubtitle(variantTitle, cakeWording, greetingWording),
    };
  });

  const rawSubtotal = raw.cost?.subtotalAmount?.amount;
  const computedSubtotal = lines.reduce((sum, item) => sum + item.lineTotal, 0);
  const subtotalAmount =
    rawSubtotal !== undefined
      ? typeof rawSubtotal === "number"
        ? rawSubtotal
        : Number.parseFloat(rawSubtotal) || computedSubtotal
      : computedSubtotal;

  const totalQuantity = lines.reduce((sum, item) => sum + item.quantity, 0);
  const customerRaw = raw.buyerIdentity?.customer;

  return {
    id: raw.id,
    lines,
    totalQuantity,
    subtotalAmount,
    subtotalFormatted: formatThousandsIDR(subtotalAmount),
    currencyCode: raw.cost?.subtotalAmount?.currencyCode ?? "IDR",
    customer: customerRaw?.email
      ? {
          email: customerRaw.email,
          firstName: customerRaw.firstName,
          lastName: customerRaw.lastName,
        }
      : null,
  };
}
