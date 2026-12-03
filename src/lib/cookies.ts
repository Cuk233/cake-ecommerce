export const AUTH_TOKEN_COOKIE = "ub_access_token";
export const AUTH_EXPIRES_COOKIE = "ub_token_expires";
export const CART_ID_COOKIE = "ub_cart_id";

export const COOKIE_BASE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};
