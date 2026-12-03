"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useAddToCart } from "@/features/cart/hooks/use-cart";
import type { ProductDetail } from "../types/product.types";
import { ProductBadge } from "./ProductCard";

const TERMS = [
  "Please allow up to 2 hours for preparation before dispatch.",
  "Minimum purchase of IDR 350,000 (subtotal) for slice cake is required for delivery.",
  "Delivery is available with a flat fare of IDR 25,000 (DKI Jakarta, Alam Sutera, BSD, Gading Serpong & Karawaci), IDR 125,000 (Depok, Tangerang & Bekasi), IDR 250,000 (Bogor) & IDR 50,000 (Surabaya).",
  "Please note: our cakes may contain allergens such as nuts, dairy, and gluten.",
  "Cancellations may be accommodated for orders that have not yet been dispatched or scheduled for same-day delivery. Please allow up to 14 working days for the refund process",
];

function sizeLabel(title: string) {
  const isNumeric = /^\d+$/.test(title.trim());
  return { value: title, unit: isNumeric ? "cm" : null };
}

function OptionalField({
  label,
  hint,
  maxLength,
  checked,
  onCheckedChange,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  maxLength: number;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="border-t border-dashed border-[#8b8b8c] py-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <label htmlFor={`${id}-check`} className="cursor-pointer text-sm font-semibold uppercase">
            {label}
          </label>
          <p id={`${id}-hint`} className="mt-1 text-xs text-[#211d1f]/60">{hint}</p>
        </div>
        <Checkbox
          id={`${id}-check`}
          checked={checked}
          onCheckedChange={(v) => onCheckedChange(v === true)}
          aria-describedby={`${id}-hint`}
        />
      </div>
      {checked && (
        <div className="mt-3">
          <Textarea
            aria-label={label}
            value={value}
            maxLength={maxLength}
            onChange={(e) => onChange(e.target.value)}
            autoFocus
          />
          <p className="mt-1 text-right text-xs text-[#211d1f]/50">{value.length}/{maxLength}</p>
        </div>
      )}
    </div>
  );
}

export function ProductDetailView({ product }: { product: ProductDetail }) {
  const firstAvailable = product.variants.find((v) => v.availableForSale) ?? product.variants[0];
  const [variantId, setVariantId] = useState(firstAvailable?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [wordingOn, setWordingOn] = useState(false);
  const [cakeWording, setCakeWording] = useState("");
  const [greetingOn, setGreetingOn] = useState(false);
  const [greeting, setGreeting] = useState("");
  const addToCart = useAddToCart();

  const variant = useMemo(
    () => product.variants.find((v) => v.id === variantId) ?? firstAvailable,
    [product.variants, variantId, firstAvailable]
  );
  const mainImage = product.images[0];
  const soldOut = !variant || !variant.availableForSale;

  function handleAdd() {
    if (!variant || soldOut) return;
    addToCart.mutate(
      {
        variantId: variant.id,
        quantity,
        cakeWording: wordingOn ? cakeWording.trim() : "",
        greetingWording: greetingOn ? greeting.trim() : "",
      },
      {
        onSuccess: () => {
          toast.success(`${product.title} added to your cart`);
        },
        onError: (error) => toast.error(error.message),
      }
    );
  }

  return (
    <div className="bg-paper-texture flex flex-1 flex-col">
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 md:grid-cols-2">
        <div className="relative aspect-square w-full md:aspect-auto md:h-full md:min-h-[600px]">
          {mainImage && (
            <Image
              src={mainImage.url}
              alt={mainImage.alt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="flex flex-col px-4 pb-0 pt-8 md:px-12 md:pt-12">
          {product.badge && (
            <div className="relative mb-6 h-6 w-fit">
              <ProductBadge badge={product.badge} className="static" />
            </div>
          )}
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold uppercase leading-8">{product.title}</h1>
            <p className="font-display text-[28px] leading-8 text-secondary" aria-label={`Price ${variant?.priceFormatted ?? ""} thousand rupiah`}>
              {variant?.priceFormatted ?? "–"}
            </p>
          </div>
          <p className="mt-2 text-xs text-[#211d1f]/60">{product.description}</p>
          {product.surabayaOnly && (
            <p className="mt-1 font-serif text-sm italic text-[#211d1f]/60">*Only available in Surabaya</p>
          )}
          <hr className="my-6 border-[#bdbdbd]" />

          {product.hasMeaningfulOptions && (
            <fieldset className="mb-6">
              <legend className="mb-3 text-sm font-semibold uppercase">Cake size</legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {product.variants.map((v) => {
                  const { value, unit } = sizeLabel(v.title);
                  const selected = v.id === variant?.id;
                  return (
                    <label
                      key={v.id}
                      className={cn(
                        "flex h-14 cursor-pointer flex-col items-center justify-center border border-dashed border-[#8b8b8c] bg-white/40 text-center transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                        selected && "border-2 border-solid border-primary bg-white",
                        !v.availableForSale && "cursor-not-allowed opacity-40"
                      )}
                    >
                      <input
                        type="radio"
                        name="cake-size"
                        value={v.id}
                        checked={selected}
                        disabled={!v.availableForSale}
                        onChange={() => setVariantId(v.id)}
                        className="sr-only"
                      />
                      <span className={cn("font-display uppercase leading-none text-secondary", unit ? "text-2xl" : "text-xl")}>
                        {value}
                      </span>
                      {unit && <span className="text-xs">{unit}</span>}
                      {!v.availableForSale && <span className="sr-only">(sold out)</span>}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          <OptionalField
            label="Add cake wording"
            hint="Optional · max. 50 characters"
            maxLength={50}
            checked={wordingOn}
            onCheckedChange={setWordingOn}
            value={cakeWording}
            onChange={setCakeWording}
          />
          <OptionalField
            label="Add greeting card"
            hint="Optional · max. 100 characters"
            maxLength={100}
            checked={greetingOn}
            onCheckedChange={setGreetingOn}
            value={greeting}
            onChange={setGreeting}
          />
          <hr className="border-[#bdbdbd]" />

          <section aria-labelledby="terms-title" className="py-6">
            <h2 id="terms-title" className="mb-3 text-sm font-semibold uppercase">Terms &amp; conditions</h2>
            <ul className="list-disc space-y-1 pl-5 text-xs leading-[1.45] text-[#211d1f]/80">
              {TERMS.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </section>

          <div className="sticky bottom-0 -mx-4 mt-6 border border-[#211d1f]/70 bg-white px-4 py-4 md:-mx-12 md:ml-0 md:mr-0 md:px-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p id="qty-label" className="mb-1 text-xs uppercase text-[#211d1f]/60">Quantity</p>
                <div role="group" aria-labelledby="qty-label" className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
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
              </div>
              <div className="flex flex-col items-end gap-1">
                {soldOut && <p role="status" className="text-xs font-semibold uppercase text-destructive">Out of stock</p>}
                <Button onClick={handleAdd} disabled={soldOut || addToCart.isPending}>
                  {addToCart.isPending ? "Adding…" : "Add to cart"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
