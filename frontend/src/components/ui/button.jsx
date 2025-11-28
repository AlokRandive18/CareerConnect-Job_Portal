import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "../../lib/utils";

const buttonVariants = {
  default:
    "bg-blue-600 text-white hover:bg-blue-500 focus-visible:ring-blue-400 dark:bg-blue-500 dark:hover:bg-blue-400",
  secondary:
    "bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus-visible:ring-slate-600",
  outline:
    "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus-visible:ring-slate-200 dark:border-slate-700 dark:bg-transparent dark:text-slate-100 dark:hover:bg-slate-800/70 dark:focus-visible:ring-slate-600",
  ghost:
    "bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-200 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70 dark:focus-visible:ring-slate-600",
  destructive:
    "bg-red-500 text-white hover:bg-red-500/90 focus-visible:ring-red-400 dark:bg-red-500/80 dark:hover:bg-red-500 dark:focus-visible:ring-red-500",
};

const sizes = {
  default: "h-11 px-5 text-sm font-semibold",
  sm: "h-9 px-4 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "h-10 w-10",
};

const Button = React.forwardRef(
  (
    { className, variant = "default", size = "default", asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-900",
          buttonVariants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };

