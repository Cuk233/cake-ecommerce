import { z } from "zod";

export const cakeWordingSchema = z.string().max(50, "Cake wording is max. 50 characters");
export const greetingSchema = z.string().max(100, "Greeting card is max. 100 characters");

export const editCartLineSchema = z.object({
  cakeWordingEnabled: z.boolean(),
  cakeWording: cakeWordingSchema,
  greetingEnabled: z.boolean(),
  greeting: greetingSchema,
});

export type EditCartLineValues = z.infer<typeof editCartLineSchema>;
