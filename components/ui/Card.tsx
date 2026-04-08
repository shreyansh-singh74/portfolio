"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { BadgeProps } from "@/types";

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center font-medium rounded-full transition-colors";

    const variants = {
      default: "bg-foreground/10 border border-foreground/20 text-foreground",
      success:
        "bg-emerald-500/20 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300",
      warning:
        "bg-yellow-500/20 border border-yellow-500/30 text-yellow-700 dark:text-yellow-300",
      error:
        "bg-red-500/20 border border-red-500/30 text-red-700 dark:text-red-300",
    };

    const sizes = {
      sm: "px-2 py-0.5 text-xs",
      md: "px-3 py-1 text-sm",
    };

    return (
      <span
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";
