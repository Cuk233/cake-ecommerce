export interface NatronFieldError {
  error?: string;
  message: string;
}

export interface NatronErrorPayload {
  success: false;
  message?: string;
  code?: number;
  errors?: NatronFieldError[];
}

export class NatronApiError extends Error {
  readonly status: number;
  readonly code: number;
  readonly fieldErrors: NatronFieldError[];

  constructor(params: {
    message: string;
    status: number;
    code?: number;
    fieldErrors?: NatronFieldError[];
  }) {
    super(params.message);
    this.name = "NatronApiError";
    this.status = params.status;
    this.code = params.code ?? 0;
    this.fieldErrors = params.fieldErrors ?? [];
  }
}

function getNatronBaseUrl(): string {
  const baseUrl = process.env.NATRON_API_BASE_URL?.trim();
  if (!baseUrl) {
    throw new Error("NATRON_API_BASE_URL environment variable is required");
  }
  return baseUrl.replace(/\/+$/, "");
}

interface NatronFetchOptions {
  method?: "GET" | "POST";
  body?: unknown;
  accessToken?: string | null;
  revalidate?: number | false;
  retryOn429?: boolean;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function natronFetch<T>(
  endpoint: string,
  options: NatronFetchOptions = {}
): Promise<T> {
  const {
    method = "GET",
    body,
    accessToken,
    revalidate = false,
    retryOn429 = true,
  } = options;

  const url = `${getNatronBaseUrl()}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (accessToken) {
    headers["Authorization"] = accessToken;
  }

  const fetchInit: RequestInit & { next?: { revalidate?: number | false } } = {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  };

  if (revalidate !== false) {
    fetchInit.next = { revalidate };
  } else {
    fetchInit.cache = "no-store";
  }

  let response = await fetch(url, fetchInit);

  if (response.status === 429 && retryOn429) {
    await sleep(1150);
    response = await fetch(url, fetchInit);
  }

  let json: unknown = null;
  try {
    json = await response.json();
  } catch {
    if (process.env.NODE_ENV === "development") {
      console.log(`[natron-fetch] ${method} ${url} (${response.status}) <non-json response>`);
    }
    throw new NatronApiError({
      message: "Unexpected response from store server. Please try again.",
      status: response.status || 500,
      code: 0,
    });
  }

  if (process.env.NODE_ENV === "development") {
    console.log(`[natron-fetch] ${method} ${url} (${response.status})`, json);
  }

  const payload = json as {
    success?: boolean;
    data?: T;
    message?: string;
    code?: number;
    errors?: NatronFieldError[];
  };

  if (!response.ok || payload.success === false) {
    throw new NatronApiError({
      message:
        payload.message ||
        (response.status === 429
          ? "Whoa, slow down! You've hit the limit. Try again in a moment."
          : "Something went wrong. Please try again."),
      status: response.status || 400,
      code: payload.code,
      fieldErrors: Array.isArray(payload.errors) ? payload.errors : [],
    });
  }

  return payload.data as T;
}
