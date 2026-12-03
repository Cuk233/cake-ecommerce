"use client";

import { create } from "zustand";

export type CartView = "list" | "edit" | "delivery";

interface CartUiState {
  isOpen: boolean;
  view: CartView;
  editingLineId: string | null;
  open: (view?: CartView) => void;
  close: () => void;
  setOpen: (open: boolean) => void;
  showList: () => void;
  showEdit: (lineId: string) => void;
  showDelivery: () => void;
}

export const useCartUi = create<CartUiState>((set) => ({
  isOpen: false,
  view: "list",
  editingLineId: null,
  open: (view = "list") => set({ isOpen: true, view }),
  close: () => set({ isOpen: false }),
  setOpen: (open) => set(open ? { isOpen: true } : { isOpen: false, view: "list", editingLineId: null }),
  showList: () => set({ view: "list", editingLineId: null }),
  showEdit: (lineId) => set({ view: "edit", editingLineId: lineId }),
  showDelivery: () => set({ view: "delivery" }),
}));
