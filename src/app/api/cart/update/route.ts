import { natronFetch } from "@/lib/natron-fetch";
import { normalizeCartResponse } from "@/features/cart/api/cart.normalizer";
import { fail, ok, readJson, readSession } from "@/lib/route-helpers";

interface UpdateBody {
  lineId: string;
  quantity?: number;
  cakeWording?: string;
  greetingWording?: string;
}

export async function POST(request: Request) {
  try {
    const body = await readJson<UpdateBody>(request);
    const { cartId } = await readSession();
    if (!cartId) {
      return fail(null);
    }
    const data = await natronFetch<unknown>("/update-cart-line", {
      method: "POST",
      body: { ...body, cartId },
    });
    return ok(normalizeCartResponse(data));
  } catch (error) {
    return fail(error);
  }
}
