import { Footer } from "@/components/layout/Footer";
import { Logo } from "@/components/layout/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-paper-texture flex flex-1 flex-col">
        <header className="flex justify-center pb-8 pt-6">
          <Logo tone="green" width={136} />
        </header>
        <main id="main-content" className="mx-auto flex w-full max-w-[448px] flex-1 flex-col gap-6 px-4 pb-16">
          {children}
        </main>
      </div>
      <Footer />
    </>
  );
}
