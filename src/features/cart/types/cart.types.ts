export interface CartLineItem {
  id: string;
  quantity: number;
  variantId: string;
  variantTitle: string;
  productTitle: string;
  availableForSale: boolean;
  unitPrice: number;
  unitPriceFormatted: string;
  lineTotal: number;
  lineTotalFormatted: string;
  currencyCode: string;
  imageUrl: string | null;
  cakeWording: string;
  greetingWording: string;
  subtitle: string;
}

export interface CartBuyerCustomer {
  email: string;
  firstName?: string | null;
  lastName?: string | null;
}

export interface Cart {
  id: string;
  lines: CartLineItem[];
  totalQuantity: number;
  subtotalAmount: number;
  subtotalFormatted: string;
  currencyCode: string;
  customer: CartBuyerCustomer | null;
}
