"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ClientApiError } from "@/lib/api-client";
import { cartClient } from "@/features/cart/api/cart.client";
import { CART_QUERY_KEY } from "@/features/cart/hooks/use-cart";
import { useCartUi } from "@/features/cart/store/cart-ui.store";
import { authClient } from "@/features/auth/api/auth.client";
import { CUSTOMER_QUERY_KEY } from "@/features/auth/hooks/use-auth";
import { checkoutClient } from "../api/checkout.client";
import { useCheckoutStore, type PendingCheckout } from "../store/checkout.store";

export function useCheckout() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const closeCart = useCartUi((s) => s.close);
  const showList = useCartUi((s) => s.showList);
  const { setPending, clearPending } = useCheckoutStore();

  async function complete(details: PendingCheckout) {
    await cartClient.bindBuyer();
    await checkoutClient.submit(details);
    queryClient.setQueryData(CART_QUERY_KEY, null);
    clearPending();
    closeCart();
    showList();
    toast.success("Checkout successful!", {
      description: "Thank you! We'll confirm your delivery details shortly.",
    });
  }

  function handleError(error: unknown) {
    if (error instanceof ClientApiError && error.status === 401) {
      router.push("/login?redirect=checkout");
      return;
    }
    clearPending();
    toast.error(error instanceof Error ? error.message : "Checkout failed. Please try again.");
  }

  async function submit(details: PendingCheckout): Promise<boolean> {
    const customer = await queryClient.fetchQuery({
      queryKey: CUSTOMER_QUERY_KEY,
      queryFn: authClient.me,
      staleTime: 0,
    });

    if (!customer) {
      setPending(details);
      closeCart();
      showList();
      toast.info("Please log in to complete your order.");
      router.push("/login?redirect=checkout");
      return false;
    }

    try {
      await complete(details);
      return true;
    } catch (error) {
      setPending(details);
      handleError(error);
      return false;
    }
  }

  return { submit, complete, handleError };
}
