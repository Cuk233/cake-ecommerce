"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authClient } from "../api/auth.client";

export const CUSTOMER_QUERY_KEY = ["customer"] as const;

export function useCustomer() {
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEY,
    queryFn: authClient.me,
    staleTime: 60_000,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authClient.logout,
    onSuccess: () => queryClient.setQueryData(CUSTOMER_QUERY_KEY, null),
  });
}
