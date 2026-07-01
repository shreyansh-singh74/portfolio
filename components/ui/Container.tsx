"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "full";
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = "md", ...props }, ref) => {
    const sizes = {
      sm: "max-w-[640px]",
      md: "max-w-[832px]",
      lg: "max-w-5xl",
      full: "max-w-full",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full mx-auto px-4 sm:px-6 lg:px-8",
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Container.displayName = "Container";
