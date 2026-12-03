import { natronFetch } from "@/lib/natron-fetch";
import { normalizeCartResponse } from "@/features/cart/api/cart.normalizer";
import { fail, ok, readJson, readSession } from "@/lib/route-helpers";

export async function POST(request: Request) {
  try {
    const { lineId } = await readJson<{ lineId: string }>(request);
    const { cartId } = await readSession();
    if (!cartId) {
      return fail(null);
    }
    const data = await natronFetch<unknown>("/remove-cart-item", {
      method: "POST",
      body: { cartId, lineIds: lineId },
    });
    return ok(normalizeCartResponse(data));
  } catch (error) {
    return fail(error);
  }
}
