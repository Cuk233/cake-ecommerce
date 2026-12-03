"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useCart } from "@/features/cart/hooks/use-cart";
import { useCartUi } from "@/features/cart/store/cart-ui.store";
import { useCustomer, useLogout } from "@/features/auth/hooks/use-auth";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/#group-order", label: "Group Order" },
  { href: "/#contact", label: "FAQ" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: cart } = useCart();
  const { data: customer } = useCustomer();
  const logout = useLogout();
  const openCart = useCartUi((s) => s.open);
  const count = cart?.totalQuantity ?? 0;

  const linkClass =
    "text-xs font-bold uppercase tracking-[0.04em] text-white hover:underline underline-offset-4";

  function handleLogout() {
    logout.mutate(undefined, {
      onSuccess: () => toast.success("You have been logged out."),
    });
  }

  const accountControl = customer ? (
    <button type="button" onClick={handleLogout} className={cn(linkClass, "cursor-pointer")}>
      Logout
    </button>
  ) : (
    <Link href="/login" className={linkClass}>
      Account
    </Link>
  );

  const cartControl = (
    <button
      type="button"
      onClick={() => openCart("list")}
      className={cn(linkClass, "cursor-pointer")}
      aria-label={count > 0 ? `Open cart, ${count} items` : "Open cart"}
    >
      Cart{count > 0 && <span className="ml-1">({count})</span>}
    </button>
  );

  return (
    <header
      className={cn(
        "z-40 w-full",
        isHome ? "absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 to-transparent" : "relative bg-primary"
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:h-[72px] md:px-10">
        <Logo width={136} className="hidden md:inline-block" />
        <Logo width={100} className="md:hidden" />

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
          <span aria-hidden className="text-white">•</span>
          {cartControl}
          {accountControl}
        </div>

        <div className="flex items-center gap-4 md:hidden">
          {cartControl}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="cursor-pointer text-white"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="flex flex-col gap-5 bg-primary px-4 pb-6 pt-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={linkClass} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          {accountControl}
        </div>
      )}
    </header>
  );
}
