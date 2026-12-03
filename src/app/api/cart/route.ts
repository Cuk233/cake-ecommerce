import { natronFetch } from "@/lib/natron-fetch";
import { normalizeCartResponse } from "@/features/cart/api/cart.normalizer";
import { clearCartCookie, fail, ok, readSession } from "@/lib/route-helpers";

export async function GET() {
  const { cartId } = await readSession();
  if (!cartId) {
    return ok(null);
  }
  try {
    const data = await natronFetch<unknown>("/get-cart", {
      method: "POST",
      body: { cartId },
    });
    const cart = normalizeCartResponse(data);
    if (!cart) {
      await clearCartCookie();
    }
    return ok(cart);
  } catch (error) {
    return fail(error);
  }
}
