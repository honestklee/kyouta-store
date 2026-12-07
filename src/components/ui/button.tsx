import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-semibold rounded-xl transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white shadow-soft hover:shadow-glow-autumn",
        sky: "bg-sky-500 hover:bg-sky-600 text-white shadow-soft",
        gold: "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-stone-950 shadow-soft",
        mint: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-soft",
        outline:
          "bg-white dark:bg-autumn-850 text-stone-800 dark:text-orange-50 border border-orange-200 dark:border-autumn-700 hover:bg-orange-50 dark:hover:bg-autumn-800 hover:border-brand-400 shadow-sm",
        secondary:
          "bg-orange-100 dark:bg-autumn-800 text-stone-900 dark:text-orange-50 hover:bg-orange-200 dark:hover:bg-autumn-700",
        ghost:
          "bg-transparent text-stone-700 dark:text-orange-100 hover:bg-orange-100/70 dark:hover:bg-autumn-800",
        destructive:
          "bg-rose-500 hover:bg-rose-600 text-white shadow-soft",
      },
      size: {
        default: "h-10 px-4 py-2 text-sm",
        sm: "h-8 px-3 text-xs rounded-lg",
        lg: "h-12 px-6 text-sm",
        icon: "h-10 w-10 text-sm",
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
