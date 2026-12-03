"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { SheetClose, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCart, useRemoveCartLine } from "../hooks/use-cart";
import { useCartUi } from "../store/cart-ui.store";

export function CartListView() {
  const { data: cart, isLoading, isError, refetch } = useCart();
  const remove = useRemoveCartLine();
  const showEdit = useCartUi((s) => s.showEdit);
  const showDelivery = useCartUi((s) => s.showDelivery);
  const close = useCartUi((s) => s.close);
  const lines = cart?.lines ?? [];

  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex items-start justify-between gap-4 px-5 pb-4 pt-6">
        <div>
          <SheetTitle>Cart</SheetTitle>
          <SheetDescription>*All prices shown are in thousands of rupiah</SheetDescription>
        </div>
        <SheetClose aria-label="Close cart" className="cursor-pointer p-0.5">
          <Icon name="close" size={24} />
        </SheetClose>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
        {isLoading ? (
          <div aria-busy="true" className="flex flex-col gap-4">
            {[0, 1].map((i) => (
              <div key={i} className="flex gap-4">
                <Skeleton className="size-20" />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div role="alert" className="flex flex-col items-start gap-3 py-6">
            <p className="text-sm text-[#211d1f]/80">We couldn&apos;t load your cart.</p>
            <Button size="sm" variant="outline" onClick={() => refetch()}>Try again</Button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-col items-start gap-4 py-10">
            <p className="font-display text-2xl">Your cart is empty</p>
            <p className="text-sm text-[#211d1f]/70">Pick a cake you love and it will show up here.</p>
            <Button asChild onClick={close}>
              <Link href="/shop">Shop cakes</Link>
            </Button>
          </div>
        ) : (
          <ul className="flex flex-col">
            {lines.map((line, index) => (
              <li
                key={line.id}
                className={index > 0 ? "mt-4 border-t border-dashed border-[#8b8b8c]/60 pt-4" : ""}
              >
                <div className="flex gap-4">
                  <div className="relative size-20 shrink-0 overflow-hidden bg-[#e8e4dc]">
                    {line.imageUrl && (
                      <Image src={line.imageUrl} alt={line.productTitle} fill sizes="80px" className="object-cover" />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold uppercase leading-5">{line.productTitle}</p>
                        <p className="font-display text-base uppercase leading-5 text-secondary">{line.lineTotalFormatted}</p>
                      </div>
                      <p className="truncate text-xs text-[#333]/70">{line.subtitle}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="flex items-baseline">
                        <span className="font-display text-base">{line.quantity}</span>
                        <span className="text-xs">x</span>
                      </p>
                      <div className="flex items-center gap-3 text-xs font-semibold uppercase">
                        <button
                          type="button"
                          onClick={() => showEdit(line.id)}
                          aria-label={`Edit ${line.productTitle}`}
                          className="cursor-pointer hover:underline underline-offset-4"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${line.productTitle}`}
                          disabled={remove.isPending && remove.variables === line.id}
                          onClick={() =>
                            remove.mutate(line.id, {
                              onError: (e) => toast.error(e.message),
                            })
                          }
                          className="cursor-pointer hover:underline underline-offset-4 disabled:opacity-40"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {lines.length > 0 && (
        <footer className="border-t border-[#bdbdbd] bg-white/60 px-5 py-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs uppercase text-[#211d1f]/70">Subtotal</span>
            <span aria-live="polite" className="font-display text-xl text-secondary">{cart?.subtotalFormatted}</span>
          </div>
          <Button className="w-full" onClick={showDelivery}>Choose delivery time</Button>
        </footer>
      )}
    </div>
  );
}
