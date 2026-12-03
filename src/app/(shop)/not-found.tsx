import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-paper-texture flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="font-display text-4xl">Cake not found</h1>
      <p className="max-w-sm text-sm text-[#211d1f]/70">
        We couldn&apos;t find that cake. It may have sold out or moved off the menu.
      </p>
      <Button asChild>
        <Link href="/shop">Back to shop</Link>
      </Button>
    </div>
  );
}
