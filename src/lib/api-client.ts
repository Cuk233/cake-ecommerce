export interface ApiFieldError {
  error?: string;
  message: string;
}

export class ClientApiError extends Error {
  readonly status: number;
  readonly code: number;
  readonly fieldErrors: ApiFieldError[];

  constructor(message: string, status: number, code = 0, fieldErrors: ApiFieldError[] = []) {
    super(message);
    this.name = "ClientApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export async function clientFetch<T>(
  path: string,
  init: { method?: "GET" | "POST"; body?: unknown } = {}
): Promise<T> {
  const { method = "GET", body } = init;
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ClientApiError("Network error. Please check your connection.", 0);
  }

  const json = (await response.json().catch(() => null)) as {
    success?: boolean;
    data?: T;
    message?: string;
    code?: number;
    errors?: ApiFieldError[];
  } | null;

  if (process.env.NODE_ENV === "development") {
    console.log(`[api-client] ${method} ${path} (${response.status})`, json);
  }

  if (!response.ok || !json || json.success === false) {
    throw new ClientApiError(
      json?.message ?? "Something went wrong. Please try again.",
      response.status,
      json?.code,
      json?.errors ?? []
    );
  }
  return json.data as T;
}
