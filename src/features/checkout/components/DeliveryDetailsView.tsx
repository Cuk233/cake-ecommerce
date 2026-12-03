"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { startOfToday } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { formatApiDate, formatDisplayDate, normalizeIndonesianPhone } from "@/lib/format";
import { useCartUi } from "@/features/cart/store/cart-ui.store";
import { DELIVERY_TIME_SLOTS, deliverySchema, type DeliveryValues } from "../schemas/checkout.schema";
import { useCheckout } from "../hooks/use-checkout";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-xs text-destructive">
      {message}
    </p>
  );
}

export function DeliveryDetailsView() {
  const showList = useCartUi((s) => s.showList);
  const { submit } = useCheckout();
  const [calendarOpen, setCalendarOpen] = useState(false);

  const { control, register, handleSubmit, formState } = useForm<DeliveryValues>({
    mode: "onTouched",
    resolver: zodResolver(deliverySchema),
    defaultValues: { phone: "" },
  });
  const { errors, isSubmitting } = formState;

  const onSubmit = handleSubmit(async (values) => {
    await submit({
      phone: normalizeIndonesianPhone(values.phone),
      deliveryDate: formatApiDate(values.deliveryDate),
      deliveryTime: values.deliveryTime,
    });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex h-full min-h-0 flex-col gap-6 overflow-y-auto px-5 py-6">
      <button
        type="button"
        onClick={showList}
        className="w-fit cursor-pointer text-sm font-semibold uppercase text-primary hover:underline underline-offset-4"
      >
        Back
      </button>
      <SheetTitle className="sr-only">Delivery details</SheetTitle>
      <SheetDescription className="sr-only">Choose when and where to deliver your order</SheetDescription>

      <div className="flex flex-col gap-0.5">
        <Label>Delivery date</Label>
        <Controller
          control={control}
          name="deliveryDate"
          render={({ field }) => (
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-describedby="date-error"
                  className={cn(
                    "flex h-12 w-full cursor-pointer items-center justify-between border-b border-[#bdbdbd] py-2.5 text-left text-base font-medium",
                    !field.value && "text-[#211d1f]/50",
                    errors.deliveryDate && "border-destructive"
                  )}
                >
                  {field.value ? formatDisplayDate(field.value) : "Pick a date"}
                  <Icon name="calendar" />
                </button>
              </PopoverTrigger>
              <PopoverContent>
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={(date) => {
                    field.onChange(date);
                    setCalendarOpen(false);
                  }}
                  disabled={{ before: startOfToday() }}
                  defaultMonth={field.value ?? new Date()}
                />
              </PopoverContent>
            </Popover>
          )}
        />
        <FieldError id="date-error" message={errors.deliveryDate?.message} />
      </div>

      <div className="flex flex-col gap-0.5">
        <Label htmlFor="delivery-time">Delivery time</Label>
        <Controller
          control={control}
          name="deliveryTime"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="delivery-time" aria-invalid={Boolean(errors.deliveryTime)} aria-describedby="time-error">
                <SelectValue placeholder="Pick a time" />
              </SelectTrigger>
              <SelectContent>
                {DELIVERY_TIME_SLOTS.map((slot) => (
                  <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        <FieldError id="time-error" message={errors.deliveryTime?.message} />
      </div>

      <div className="flex flex-col gap-0.5">
        <Label htmlFor="phone">Phone number</Label>
        <div className="flex items-center gap-3 border-b border-[#bdbdbd] focus-within:border-primary has-[[aria-invalid=true]]:border-destructive">
          <span className="text-base font-medium">+62</span>
          <Input
            id="phone"
            type="tel"
            inputMode="numeric"
            maxLength={14}
            autoComplete="tel-national"
            placeholder="Input phone number"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby="phone-help phone-error"
            className="border-b-0 focus-visible:border-transparent"
            {...register("phone")}
          />
        </div>
        <p id="phone-help" className="mt-2 text-xs leading-4 text-[#211d1f]/80">
          Enter your phone number or your U+Rewards phone number to earn U+ points on this order.
        </p>
        <FieldError id="phone-error" message={errors.phone?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Processing…" : "Proceed to checkout"}
      </Button>
    </form>
  );
}
