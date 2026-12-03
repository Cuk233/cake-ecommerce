import { natronFetch } from "@/lib/natron-fetch";
import { normalizeCartResponse } from "@/features/cart/api/cart.normalizer";
import { fail, ok, readSession } from "@/lib/route-helpers";

export async function POST() {
  try {
    const { cartId, accessToken } = await readSession();
    if (!cartId || !accessToken) {
      return fail(null);
    }
    const data = await natronFetch<unknown>("/update-cart-buyer-identity", {
      method: "POST",
      body: { cartId },
      accessToken,
    });
    return ok(normalizeCartResponse(data));
  } catch (error) {
    return fail(error);
  }
}
