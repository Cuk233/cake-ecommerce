"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useCustomer } from "@/features/auth/hooks/use-auth";
import { useCart } from "@/features/cart/hooks/use-cart";
import { useCheckoutStore } from "../store/checkout.store";
import { useCheckout } from "../hooks/use-checkout";

/**
 * Resumes a checkout that was interrupted by the login redirect:
 * once the customer is authenticated and the cart is loaded, bind the buyer
 * identity and complete checkout with the saved delivery details.
 */
export function AutoCheckoutRunner() {
  const pending = useCheckoutStore((s) => s.pending);
  const clearPending = useCheckoutStore((s) => s.clearPending);
  const { data: customer, isFetched: customerFetched } = useCustomer();
  const { data: cart, isFetched: cartFetched } = useCart();
  const { complete, handleError } = useCheckout();
  const running = useRef(false);

  useEffect(() => {
    if (!pending || running.current) return;
    if (!customerFetched || !cartFetched || !customer) return;

    if (!cart || cart.lines.length === 0) {
      clearPending();
      toast.error("Your cart is empty, so we couldn't continue checkout.");
      return;
    }

    running.current = true;
    const toastId = toast.loading("Completing your order…");
    complete(pending)
      .then(() => toast.dismiss(toastId))
      .catch((error) => {
        toast.dismiss(toastId);
        handleError(error);
      })
      .finally(() => {
        running.current = false;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, customer, customerFetched, cart, cartFetched]);

  return null;
}
