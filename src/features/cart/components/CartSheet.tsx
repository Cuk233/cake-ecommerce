"use client";

import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useCartUi } from "../store/cart-ui.store";
import { CartListView } from "./CartListView";
import { CartEditItemView } from "./CartEditItemView";
import { DeliveryDetailsView } from "@/features/checkout/components/DeliveryDetailsView";

export function CartSheet() {
  const { isOpen, view, setOpen } = useCartUi();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent aria-describedby={undefined} className="p-0">
        {view === "list" && <CartListView />}
        {view === "edit" && <CartEditItemView />}
        {view === "delivery" && <DeliveryDetailsView />}
      </SheetContent>
    </Sheet>
  );
}
