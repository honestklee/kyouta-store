import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 px-2.5 py-0.5 font-pixel text-[9px] uppercase tracking-wider border rounded-full transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-orange-100/95 text-orange-900 border-orange-300 dark:bg-brand-500/25 dark:text-orange-200 dark:border-brand-400/50",
        sky: "bg-sky-100/95 text-sky-900 border-sky-300 dark:bg-sky-500/25 dark:text-sky-200 dark:border-sky-400/50",
        gold: "bg-amber-100/95 text-amber-900 border-amber-300 dark:bg-amber-500/25 dark:text-amber-200 dark:border-amber-400/50",
        mint: "bg-emerald-100/95 text-emerald-900 border-emerald-300 dark:bg-emerald-500/25 dark:text-emerald-200 dark:border-emerald-400/50",
        outline:
          "bg-white text-stone-700 border-orange-200 dark:bg-autumn-850 dark:text-orange-100 dark:border-autumn-700",
        destructive:
          "bg-rose-100/95 text-rose-900 border-rose-300 dark:bg-rose-500/25 dark:text-rose-200 dark:border-rose-400/50",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
