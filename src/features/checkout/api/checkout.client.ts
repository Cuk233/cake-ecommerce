import { clientFetch } from "@/lib/api-client";
import type { PendingCheckout } from "../store/checkout.store";

export const checkoutClient = {
  submit: (input: PendingCheckout) =>
    clientFetch<{ message: string }>("/api/checkout", { method: "POST", body: input }),
};
