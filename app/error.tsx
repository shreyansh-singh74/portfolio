"use client";

import { useEffect } from "react";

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
    <section className="flex flex-col items-center justify-center py-24 text-center sm:py-32">
      <span className="mb-3 inline-flex items-center rounded-full bg-[#fff1e6] px-3 py-1 text-xs font-semibold text-[#784126]">
        Unexpected error
      </span>
      <h1 className="font-display text-[clamp(28px,4vw,42px)] font-semibold tracking-[-0.035em] text-[#222]">
        Something went wrong
      </h1>
      <p className="mt-2.5 max-w-[38ch] text-[15px] text-[#575757]">
        An unexpected error occurred while rendering this page.
      </p>
      <button
        type="button"
        onClick={reset}
        className="pressable mt-7 inline-flex min-h-[40px] items-center rounded-[11px] bg-[#222] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#383838]"
      >
        Try again
      </button>
    </section>
  );
}
