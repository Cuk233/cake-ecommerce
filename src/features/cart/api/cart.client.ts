import { clientFetch } from "@/lib/api-client";
import type { Cart } from "../types/cart.types";

export interface AddToCartInput {
  variantId: string;
  quantity: number;
  cakeWording?: string;
  greetingWording?: string;
}

export interface UpdateCartLineInput {
  lineId: string;
  quantity: number;
  cakeWording: string;
  greetingWording: string;
}

export const cartClient = {
  get: () => clientFetch<Cart | null>("/api/cart"),
  add: (input: AddToCartInput) =>
    clientFetch<Cart | null>("/api/cart/add", { method: "POST", body: input }),
  update: (input: UpdateCartLineInput) =>
    clientFetch<Cart | null>("/api/cart/update", { method: "POST", body: input }),
  remove: (lineId: string) =>
    clientFetch<Cart | null>("/api/cart/remove", { method: "POST", body: { lineId } }),
  bindBuyer: () =>
    clientFetch<Cart | null>("/api/cart/bind-buyer", { method: "POST" }),
};
