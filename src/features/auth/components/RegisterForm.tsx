"use client";

import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { ClientApiError } from "@/lib/api-client";
import { authClient } from "../api/auth.client";
import { registerSchema, type RegisterValues } from "../schemas/auth.schema";
import { useAfterAuth } from "../hooks/use-after-auth";
import { AuthField, PasswordField } from "./AuthFields";

const API_FIELD_MAP: Record<string, keyof RegisterValues> = {
  email: "email",
  password: "password",
  first_name: "first_name",
  last_name: "last_name",
};

const PASSWORD_RULES = [
  { id: "length", label: "8 characters", test: (value: string) => value.length >= 8 },
  {
    id: "case",
    label: "Upper and lower case",
    test: (value: string) => /[a-z]/.test(value) && /[A-Z]/.test(value),
  },
  { id: "number", label: "Number", test: (value: string) => /\d/.test(value) },
] as const;

export function RegisterForm() {
  const afterAuth = useAfterAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const { register, control, handleSubmit, setError, formState } = useForm<RegisterValues>({
    mode: "onTouched",
    resolver: zodResolver(registerSchema),
    defaultValues: { password: "", subscribe: false },
  });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  const { errors, isSubmitting } = formState;

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await authClient.register(values);
      await afterAuth("Your account is ready!");
    } catch (error) {
      if (error instanceof ClientApiError) {
        let mapped = false;
        for (const fe of error.fieldErrors) {
          const field = fe.error ? API_FIELD_MAP[fe.error] : undefined;
          if (field) {
            setError(field, { message: fe.message });
            mapped = true;
          }
        }
        if (error.code === 4) {
          setError("email", { message: "This e-mail is already registered. Try logging in." });
        } else if (!mapped) {
          setFormError(error.message);
        }
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="new-title" className="flex flex-col gap-4">
      <div>
        <h1 id="new-title" className="text-2xl font-bold uppercase leading-8">New customers</h1>
        <p className="mt-1 max-w-[320px] text-sm text-[#211d1f]/70">
          Create an account for seamless checkout experience &amp; access to your order history
        </p>
      </div>
      <AuthField
        id="reg-email"
        label="Email"
        type="email"
        autoComplete="username"
        placeholder="Enter email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        id="reg-password"
        label="Create password"
        autoComplete="new-password"
        placeholder="Enter password"
        error={errors.password?.message}
        hint={
          <div id="reg-password-rules" className="mt-2 text-xs leading-5">
            <p className="text-[#211d1f]/80">Password must contain:</p>
            <ul className="mt-1 space-y-0.5 pl-1">
              {PASSWORD_RULES.map((rule) => {
                const met = rule.test(password);
                return (
                  <li
                    key={rule.id}
                    className={cn(
                      "flex items-center gap-1.5 transition-colors",
                      met ? "font-medium text-green-700" : "text-[#211d1f]/70",
                    )}
                  >
                    {met ? (
                      <Check className="size-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <span
                        className="inline-flex size-3.5 shrink-0 items-center justify-center"
                        aria-hidden="true"
                      >
                        •
                      </span>
                    )}
                    <span>{rule.label}</span>
                    <span className="sr-only">{met ? " (met)" : " (not met)"}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        }
        aria-describedby="reg-password-rules"
        {...register("password")}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AuthField
          id="reg-first"
          label="First name"
          autoComplete="given-name"
          placeholder="Enter first name"
          error={errors.first_name?.message}
          {...register("first_name")}
        />
        <AuthField
          id="reg-last"
          label="Last name"
          autoComplete="family-name"
          placeholder="Enter last name"
          error={errors.last_name?.message}
          {...register("last_name")}
        />
      </div>
      <div className="flex items-center gap-3">
        <Controller
          control={control}
          name="subscribe"
          render={({ field }) => (
            <Checkbox
              id="reg-subscribe"
              checked={field.value}
              onCheckedChange={(v) => field.onChange(v === true)}
              className="border-[#8b8b8c]"
            />
          )}
        />
        <label htmlFor="reg-subscribe" className="cursor-pointer text-sm">
          Send me latest info &amp; promotions about Union Bakery
        </label>
      </div>
      {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Register"}
      </Button>
      <p className="text-center text-sm">
        By signing up, you agree to our <a href="#" className="font-bold text-primary">Terms of Service</a> and{" "}
        <a href="#" className="font-bold text-primary">Privacy Policy</a>
      </p>
    </form>
  );
}
