import { z } from "zod";

export const DELIVERY_TIME_SLOTS = ["11AM - 2PM", "3PM - 5PM", "6PM - 8PM"] as const;

export const deliverySchema = z.object({
  deliveryDate: z.date({
    required_error: "Choose a delivery date",
    invalid_type_error: "Choose a delivery date",
  }),
  deliveryTime: z.enum(DELIVERY_TIME_SLOTS, {
    errorMap: () => ({ message: "Choose a delivery time" }),
  }),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .regex(/^[\d\s-]+$/, "Phone number must contain digits only")
    .refine((v) => v.replace(/\D/g, "").length >= 8, "Phone number must be at least 8 digits")
    .refine((v) => v.replace(/\D/g, "").length <= 14, "Phone number must be at most 14 digits"),
});

export type DeliveryValues = z.infer<typeof deliverySchema>;
