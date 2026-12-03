"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCart, useUpdateCartLine } from "../hooks/use-cart";
import { useCartUi } from "../store/cart-ui.store";
import { editCartLineSchema, type EditCartLineValues } from "../schemas/cart.schema";
import { formatThousandsIDR } from "@/lib/format";

export function CartEditItemView() {
  const { data: cart } = useCart();
  const editingLineId = useCartUi((s) => s.editingLineId);
  const showList = useCartUi((s) => s.showList);
  const update = useUpdateCartLine();
  const line = cart?.lines.find((l) => l.id === editingLineId);
  const [quantity, setQuantity] = useState(line?.quantity ?? 1);

  const { control, register, handleSubmit, watch, formState } = useForm<EditCartLineValues>({
    mode: "onTouched",
    resolver: zodResolver(editCartLineSchema),
    defaultValues: {
      cakeWordingEnabled: Boolean(line?.cakeWording),
      cakeWording: line?.cakeWording ?? "",
      greetingEnabled: Boolean(line?.greetingWording),
      greeting: line?.greetingWording ?? "",
    },
  });

  useEffect(() => {
    if (!line) showList();
  }, [line, showList]);

  if (!line) return null;

  const wordingOn = watch("cakeWordingEnabled");
  const greetingOn = watch("greetingEnabled");
  const total = formatThousandsIDR(line.unitPrice * quantity);

  const onSubmit = handleSubmit((values) => {
    update.mutate(
      {
        lineId: line.id,
        quantity,
        cakeWording: values.cakeWordingEnabled ? values.cakeWording.trim() : "",
        greetingWording: values.greetingEnabled ? values.greeting.trim() : "",
      },
      {
        onSuccess: () => {
          toast.success("Cart updated");
          showList();
        },
        onError: (error) => toast.error(error.message),
      }
    );
  });

  return (
    <form onSubmit={onSubmit} className="flex h-full min-h-0 flex-col overflow-y-auto px-5 py-6" noValidate>
      <button
        type="button"
        onClick={showList}
        className="mb-6 w-fit cursor-pointer text-sm font-semibold uppercase text-primary hover:underline underline-offset-4"
      >
        Back
      </button>
      <SheetTitle className="text-2xl leading-8">{line.productTitle}</SheetTitle>
      <SheetDescription className="sr-only">Edit wording and quantity for this item</SheetDescription>
      <hr className="my-5 border-[#bdbdbd]" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <label htmlFor="wording-check" className="cursor-pointer text-sm font-semibold uppercase">Add cake wording</label>
          <p className="mt-0.5 text-xs text-[#211d1f]/60">Optional · max. 50 characters</p>
        </div>
        <Controller
          control={control}
          name="cakeWordingEnabled"
          render={({ field }) => (
            <Checkbox id="wording-check" checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} />
          )}
        />
      </div>
      {wordingOn && (
        <div className="mt-3">
          <Textarea
            aria-label="Cake wording"
            maxLength={50}
            aria-invalid={Boolean(formState.errors.cakeWording)}
            {...register("cakeWording")}
          />
          {formState.errors.cakeWording && (
            <p role="alert" className="mt-1 text-xs text-destructive">{formState.errors.cakeWording.message}</p>
          )}
        </div>
      )}

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <label htmlFor="greeting-check" className="cursor-pointer text-sm font-semibold uppercase">Add greeting card</label>
          <p className="mt-0.5 text-xs text-[#211d1f]/60">Optional · max. 100 characters</p>
        </div>
        <Controller
          control={control}
          name="greetingEnabled"
          render={({ field }) => (
            <Checkbox id="greeting-check" checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} />
          )}
        />
      </div>
      {greetingOn && (
        <div className="mt-3">
          <Textarea
            aria-label="Greeting card message"
            maxLength={100}
            aria-invalid={Boolean(formState.errors.greeting)}
            {...register("greeting")}
          />
          {formState.errors.greeting && (
            <p role="alert" className="mt-1 text-xs text-destructive">{formState.errors.greeting.message}</p>
          )}
        </div>
      )}

      <hr className="my-5 border-[#bdbdbd]" />
      <div className="flex items-center justify-between">
        <div role="group" aria-label="Quantity" className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full border border-[#211d1f] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Minus className="size-3.5" />
          </button>
          <span aria-live="polite" className="w-5 text-center font-display text-base">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full border border-[#211d1f]"
          >
            <Plus className="size-3.5" />
          </button>
        </div>
        <p className="font-display text-xl text-secondary">{total}</p>
      </div>

      <Button type="submit" className="mt-6 w-full" disabled={update.isPending}>
        {update.isPending ? "Updating…" : "Update"}
      </Button>
    </form>
  );
}
