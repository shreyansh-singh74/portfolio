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
        <p className="font-ui mb-3 text-xs uppercase tracking-[0.12em] text-muted">
          Error
        </p>
        <h1 className="text-[clamp(1.75rem,1.35rem+2vw,3rem)] text-foreground">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-muted">
          An unexpected error occurred. Try again.
        </p>
        <button
          onClick={reset}
          className="font-ui mt-8 inline-flex items-center border-b border-accent-primary text-sm font-semibold text-accent-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
        >
          Try again
        </button>
      </div>
    </Container>
  );
}
