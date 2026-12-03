import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-bold uppercase tracking-[0.04em] transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f4b1f]",
  {
    variants: {
      variant: {
        default: "bg-[#3f4b1f] text-white hover:bg-[#2f3915]",
        secondary: "bg-[#661419] text-white hover:bg-[#4e0f13]",
        outline:
          "border border-[#211d1f] bg-transparent text-[#211d1f] hover:bg-[#211d1f] hover:text-white",
        ghost:
          "bg-transparent text-[#211d1f] hover:bg-[#f4f2ee] font-semibold tracking-normal",
        link: "text-[#3f4b1f] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-12 px-6 py-3.5",
        sm: "h-10 px-4 py-2.5 text-xs",
        lg: "h-13 px-8 py-4",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
