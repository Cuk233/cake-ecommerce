import { NatronApiError, natronFetch } from "@/lib/natron-fetch";
import {
  clearCartCookie,
  fail,
  ok,
  readJson,
  readSession,
} from "@/lib/route-helpers";

interface CheckoutBody {
  phone: string;
  deliveryTime: string;
  deliveryDate: string;
}

export async function POST(request: Request) {
  try {
    const body = await readJson<CheckoutBody>(request);
    const { cartId, accessToken } = await readSession();
    if (!accessToken) {
      throw new NatronApiError({
        message: "Not Authenticated",
        status: 401,
        code: 6,
      });
    }
    if (!cartId) {
      throw new NatronApiError({
        message: "Your cart is empty.",
        status: 400,
        code: 3,
      });
    }
    const data = await natronFetch<{ message: string }>("/checkout", {
      method: "POST",
      body: { ...body, cartId },
      accessToken,
    });
    await clearCartCookie();
    return ok(data);
  } catch (error) {
    return fail(error);
  }
}
