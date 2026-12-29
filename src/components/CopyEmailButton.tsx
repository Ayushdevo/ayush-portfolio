"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

interface CopyEmailButtonProps {
  email: string;
  variant?: "primary" | "subtle";
  className?: string;
}

export function CopyEmailButton({
  email,
  variant = "subtle",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  const base =
    variant === "primary"
      ? "inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-subtle"
      : "inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${base} cursor-pointer ${className}`}
      aria-label={copied ? "Email copied to clipboard" : `Copy email address ${email}`}
    >
      {copied ? (
        <>
          <CheckIcon className="h-3.5 w-3.5 text-signal" />
          <span className="text-signal">Copied</span>
        </>
      ) : (
        <>
          <CopyIcon className="h-3.5 w-3.5" />
          <span>{variant === "primary" ? "Copy email" : email}</span>
        </>
      )}
    </button>
  );
}
