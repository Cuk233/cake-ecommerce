import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartSheet } from "@/features/cart/components/CartSheet";
import { AutoCheckoutRunner } from "@/features/checkout/components/AutoCheckoutRunner";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="relative flex flex-1 flex-col">
        <Navbar />
        <main id="main-content" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
      </div>
      <CartSheet />
      <AutoCheckoutRunner />
    </>
  );
}
