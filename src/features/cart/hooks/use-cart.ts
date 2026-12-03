"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cartClient, type AddToCartInput, type UpdateCartLineInput } from "../api/cart.client";
import type { Cart } from "../types/cart.types";

export const CART_QUERY_KEY = ["cart"] as const;

export function useCart() {
  return useQuery({
    queryKey: CART_QUERY_KEY,
    queryFn: cartClient.get,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AddToCartInput) => cartClient.add(input),
    onSuccess: (cart) => queryClient.setQueryData(CART_QUERY_KEY, cart),
  });
}

export function useUpdateCartLine() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateCartLineInput) => cartClient.update(input),
    onSuccess: (cart) => queryClient.setQueryData(CART_QUERY_KEY, cart),
  });
}

export function useRemoveCartLine() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (lineId: string) => cartClient.remove(lineId),
    onMutate: async (lineId) => {
      await queryClient.cancelQueries({ queryKey: CART_QUERY_KEY });
      const previous = queryClient.getQueryData<Cart | null>(CART_QUERY_KEY);
      if (previous) {
        const lines = previous.lines.filter((line) => line.id !== lineId);
        queryClient.setQueryData<Cart>(CART_QUERY_KEY, {
          ...previous,
          lines,
          totalQuantity: lines.reduce((sum, l) => sum + l.quantity, 0),
        });
      }
      return { previous };
    },
    onError: (_error, _lineId, context) => {
      queryClient.setQueryData(CART_QUERY_KEY, context?.previous ?? null);
    },
    onSuccess: (cart) => queryClient.setQueryData(CART_QUERY_KEY, cart),
  });
}
