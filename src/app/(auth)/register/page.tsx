import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <>
      <section className="bg-white p-6">
        <Suspense>
          <RegisterForm />
        </Suspense>
      </section>
      <p className="text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-primary hover:underline underline-offset-4">
          Log in
        </Link>
      </p>
    </>
  );
}
