export interface RawShopifyMoney {
  amount: string | number;
  currencyCode: string;
}

export interface RawProductSummary {
  id: string;
  title: string;
  handle: string;
  isPackaging?: boolean | { value?: string } | null;
  metafield?: unknown;
  isPO?: unknown;
  bestseller?: boolean | { value?: string } | string | null;
  seasonal?: boolean | { value?: string } | string | null;
  priceRange?: {
    maxVariantPrice?: RawShopifyMoney;
  };
  media?: {
    nodes?: Array<{
      id: string;
      previewImage?: {
        url: string;
        altText?: string | null;
        width?: number;
        height?: number;
      };
    }>;
  };
}

export interface RawProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions?: Array<{
    name: string;
    value: string;
  }>;
  price: RawShopifyMoney;
}

export interface RawProductOption {
  name: string;
  optionValues: Array<{
    id: string;
    name: string;
  }>;
}

export interface RawProductDetail {
  id: string;
  title: string;
  description?: string | null;
  bestseller?: boolean | { value?: string } | string | null;
  seasonal?: boolean | { value?: string } | string | null;
  variants?: {
    nodes?: RawProductVariant[];
  };
  options?: RawProductOption[];
  images?: {
    nodes?: Array<{
      id: string;
      width?: number;
      height?: number;
      url: string;
      altText?: string | null;
    }>;
  };
}

export type ProductBadgeType = "BEST SELLER" | "SEASONAL" | null;

export interface ProductSummary {
  id: string;
  title: string;
  handle: string;
  priceAmount: number;
  priceFormatted: string;
  currencyCode: string;
  imageUrl: string | null;
  imageAlt: string;
  badge: ProductBadgeType;
  surabayaOnly: boolean;
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  priceAmount: number;
  priceFormatted: string;
  currencyCode: string;
  selectedOptions: Array<{ name: string; value: string }>;
}

export interface ProductDetail {
  id: string;
  title: string;
  handle: string;
  description: string;
  badge: ProductBadgeType;
  surabayaOnly: boolean;
  images: Array<{
    id: string;
    url: string;
    width: number;
    height: number;
    alt: string;
  }>;
  options: RawProductOption[];
  variants: ProductVariant[];
  hasMeaningfulOptions: boolean;
}
