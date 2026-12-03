import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <>
      <section className="bg-white p-6">
        <Suspense>
          <LoginForm />
        </Suspense>
      </section>
      <section aria-labelledby="new-customers" className="flex flex-col gap-4 bg-white p-6">
        <div>
          <h2 id="new-customers" className="text-2xl font-bold uppercase leading-8">New customers</h2>
          <p className="mt-1 max-w-[320px] text-sm text-[#211d1f]/70">
            Create an account for seamless checkout experience &amp; access to your order history
          </p>
        </div>
        <Button asChild className="w-full">
          <Link href="/register">Register</Link>
        </Button>
      </section>
    </>
  );
}
