import { natronFetch } from "@/lib/natron-fetch";
import { normalizeCartResponse } from "@/features/cart/api/cart.normalizer";
import {
  fail,
  ok,
  readJson,
  readSession,
  setCartCookie,
} from "@/lib/route-helpers";

interface AddBody {
  variantId: string;
  quantity: number;
  cakeWording?: string;
  greetingWording?: string;
}

export async function POST(request: Request) {
  try {
    const body = await readJson<AddBody>(request);
    const { cartId, accessToken } = await readSession();

    const payload = {
      variantId: body.variantId,
      quantity: body.quantity,
      cakeWording: body.cakeWording ?? "",
      greetingWording: body.greetingWording ?? "",
    };

    const data = cartId
      ? await natronFetch<unknown>("/cart-line-add", {
          method: "POST",
          body: { ...payload, cartId },
        })
      : await natronFetch<unknown>("/createCart", {
          method: "POST",
          body: payload,
          accessToken,
        });

    const cart = normalizeCartResponse(data);
    if (cart) {
      await setCartCookie(cart.id);
    }
    return ok(cart, 201);
  } catch (error) {
    return fail(error);
  }
}
