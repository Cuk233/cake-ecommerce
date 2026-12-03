import { clearAuthCookies, ok } from "@/lib/route-helpers";

export async function POST() {
  await clearAuthCookies();
  return ok({ authenticated: false });
}
