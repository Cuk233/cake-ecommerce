import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AUTH_EXPIRES_COOKIE,
  AUTH_TOKEN_COOKIE,
  CART_ID_COOKIE,
  COOKIE_BASE_OPTIONS,
} from "@/lib/cookies";
import { NatronApiError } from "@/lib/natron-fetch";

export async function readSession() {
  const store = await cookies();
  return {
    accessToken: store.get(AUTH_TOKEN_COOKIE)?.value ?? null,
    cartId: store.get(CART_ID_COOKIE)?.value ?? null,
  };
}

export async function setAuthCookies(accessToken: string, expiresAt: string) {
  const store = await cookies();
  const expires = new Date(expiresAt);
  const options = Number.isNaN(expires.getTime())
    ? COOKIE_BASE_OPTIONS
    : { ...COOKIE_BASE_OPTIONS, expires };
  store.set(AUTH_TOKEN_COOKIE, accessToken, options);
  store.set(AUTH_EXPIRES_COOKIE, expiresAt, options);
}

export async function clearAuthCookies() {
  const store = await cookies();
  store.delete(AUTH_TOKEN_COOKIE);
  store.delete(AUTH_EXPIRES_COOKIE);
}

export async function setCartCookie(cartId: string) {
  const store = await cookies();
  store.set(CART_ID_COOKIE, cartId, {
    ...COOKIE_BASE_OPTIONS,
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearCartCookie() {
  const store = await cookies();
  store.delete(CART_ID_COOKIE);
}

export function ok<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function fail(error: unknown) {
  if (error instanceof NatronApiError) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
        code: error.code,
        errors: error.fieldErrors,
      },
      { status: error.status }
    );
  }
  return NextResponse.json(
    {
      success: false,
      message: "Something went wrong. Please try again.",
      code: 0,
      errors: [],
    },
    { status: 500 }
  );
}

export async function readJson<T>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw new NatronApiError({ message: "Invalid Input!", status: 400, code: 3 });
  }
}
