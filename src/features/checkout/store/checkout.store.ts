"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface PendingCheckout {
  phone: string;
  deliveryDate: string;
  deliveryTime: string;
}

interface CheckoutState {
  pending: PendingCheckout | null;
  setPending: (pending: PendingCheckout) => void;
  clearPending: () => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      pending: null,
      setPending: (pending) => set({ pending }),
      clearPending: () => set({ pending: null }),
    }),
    {
      name: "ub-pending-checkout",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
