"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { ClientApiError } from "@/lib/api-client";
import { authClient } from "../api/auth.client";
import { loginSchema, type LoginValues } from "../schemas/auth.schema";
import { useAfterAuth } from "../hooks/use-after-auth";
import { useCheckoutStore } from "@/features/checkout/store/checkout.store";
import { AuthField, PasswordField } from "./AuthFields";

export function LoginForm() {
  const afterAuth = useAfterAuth();
  const hasPending = useCheckoutStore((s) => s.pending !== null);
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, setError, formState } = useForm<LoginValues>({
    mode: "onTouched",
    resolver: zodResolver(loginSchema),
  });
  const { errors, isSubmitting } = formState;

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await authClient.login(values);
      await afterAuth("Welcome back!");
    } catch (error) {
      if (error instanceof ClientApiError) {
        for (const fe of error.fieldErrors) {
          if (fe.error === "email" || fe.error === "password") {
            setError(fe.error, { message: fe.message });
          }
        }
        if (error.fieldErrors.length === 0) setFormError(error.message);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="returning-title" className="flex flex-col gap-4">
      <div>
        <h1 id="returning-title" className="text-2xl font-bold uppercase leading-8">Returning customers</h1>
        <p className="mt-1 text-sm text-[#211d1f]/70">
          {hasPending
            ? "Log in to finish your order — your delivery details are saved."
            : "If you already have an account, please log in to continue"}
        </p>
      </div>
      <AuthField
        id="login-email"
        label="Email"
        type="email"
        autoComplete="username"
        placeholder="Enter email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        id="login-password"
        label="Password"
        autoComplete="current-password"
        placeholder="Enter password"
        error={errors.password?.message}
        {...register("password")}
      />
      <div className="text-right">
        <a
          href="mailto:bakery@unionjkt.com?subject=Password%20reset"
          className="text-xs font-bold uppercase text-primary hover:underline underline-offset-4"
        >
          Forgot password
        </a>
      </div>
      {formError && (
        <p role="alert" className="text-sm text-destructive">{formError}</p>
      )}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Logging in…" : "Login"}
      </Button>
    </form>
  );
}
