"use client";

import { useState } from "react";
interface CopyMailButtonProps {
  email: string;
}

export function CopyMailButton({ email }: CopyMailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for browsers without clipboard API
      const el = document.createElement("textarea");
      el.value = email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="font-ui inline-flex items-center gap-2 border-b border-accent-secondary text-sm font-medium text-accent-secondary transition-colors hover:text-accent-primary hover:border-accent-primary"
    >
      <span aria-hidden>{copied ? "✓" : "✉"}</span>
      {copied ? "Copied!" : "Copy mail"}
    </button>
  );
}
