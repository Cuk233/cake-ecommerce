"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { authClient } from "../api/auth.client";
import { CUSTOMER_QUERY_KEY } from "./../hooks/use-auth";
import { useCheckoutStore } from "@/features/checkout/store/checkout.store";

export function useAfterAuth() {
  const router = useRouter();
  const params = useSearchParams();
  const queryClient = useQueryClient();

  return async function afterAuth(welcome: string) {
    await queryClient.fetchQuery({
      queryKey: CUSTOMER_QUERY_KEY,
      queryFn: authClient.me,
      staleTime: 0,
    });
    const hasPendingCheckout = useCheckoutStore.getState().pending !== null;
    const redirect = params.get("redirect");
    const safeRedirect =
      redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : "/";
    toast.success(welcome);
    router.push(hasPendingCheckout ? "/" : safeRedirect);
    router.refresh();
  };
}
