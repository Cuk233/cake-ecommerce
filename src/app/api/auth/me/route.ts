import { natronFetch, NatronApiError } from "@/lib/natron-fetch";
import { clearAuthCookies, fail, ok, readSession } from "@/lib/route-helpers";
import type { Customer } from "@/features/auth/types/auth.types";

export async function GET() {
  const { accessToken } = await readSession();
  if (!accessToken) {
    return ok(null);
  }
  try {
    const customer = await natronFetch<Customer>("/customer", { accessToken });
    return ok(customer);
  } catch (error) {
    if (error instanceof NatronApiError && error.status === 401) {
      await clearAuthCookies();
      return ok(null);
    }
    return fail(error);
  }
}
