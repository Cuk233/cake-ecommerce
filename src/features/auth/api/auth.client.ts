import { clientFetch } from "@/lib/api-client";
import type { Customer } from "../types/auth.types";
import type { LoginValues, RegisterValues } from "../schemas/auth.schema";

export const authClient = {
  me: () => clientFetch<Customer | null>("/api/auth/me"),
  login: (values: LoginValues) =>
    clientFetch<{ authenticated: boolean }>("/api/auth/login", {
      method: "POST",
      body: values,
    }),
  register: (values: RegisterValues) =>
    clientFetch<{ authenticated: boolean }>("/api/auth/register", {
      method: "POST",
      body: {
        email: values.email,
        password: values.password,
        first_name: values.first_name,
        last_name: values.last_name,
      },
    }),
  logout: () => clientFetch<{ authenticated: boolean }>("/api/auth/logout", { method: "POST" }),
};
