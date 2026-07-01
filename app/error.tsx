"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container>
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <p className="text-xs font-mono uppercase tracking-wider text-foreground/50 mb-3">
          Error
        </p>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-foreground/60">
          An unexpected error occurred. Try again.
        </p>
        <button
          onClick={reset}
          className="mt-8 inline-flex items-center bg-foreground text-background font-semibold px-5 py-2.5 rounded-full text-sm transition-opacity hover:opacity-85"
        >
          Try again
        </button>
      </div>
    </Container>
  );
}
