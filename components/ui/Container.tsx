import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "full";
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = "md", ...props }, ref) => {
    const sizes = {
      sm: "max-w-[62ch]",
      md: "max-w-[70ch]",
      lg: "max-w-[78ch]",
      full: "max-w-full",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full mx-auto px-5 sm:px-6",
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Container.displayName = "Container";
