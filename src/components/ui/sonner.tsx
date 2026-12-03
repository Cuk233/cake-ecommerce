"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="top-center"
      toastOptions={{
        classNames: {
          toast:
            "!rounded-none !border !border-[#3f4b1f] !bg-white !text-[#211d1f] !font-sans !shadow-lg",
          title: "!font-semibold !text-sm !text-[#211d1f]",
          description: "!text-xs !text-[#6e6b6c]",
          success: "!border-[#3f4b1f]",
          error: "!border-[#b42318]",
        },
      }}
      {...props}
    />
  );
}
