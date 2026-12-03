import { natronFetch } from "@/lib/natron-fetch";
import { fail, ok, readJson, setAuthCookies } from "@/lib/route-helpers";
import type { AuthTokenData } from "@/features/auth/types/auth.types";

interface RegisterBody {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export async function POST(request: Request) {
  try {
    const body = await readJson<RegisterBody>(request);
    const data = await natronFetch<AuthTokenData>("/register", {
      method: "POST",
      body,
      retryOn429: false,
    });
    await setAuthCookies(data.accessToken, data.expiresAt);
    return ok({ authenticated: true }, 201);
  } catch (error) {
    return fail(error);
  }
}
