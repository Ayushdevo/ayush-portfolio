"use client";

import { FileTextIcon } from "./Icons";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex cursor-pointer items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent"
    >
      <FileTextIcon className="h-4 w-4" />
      <span>Save / Print PDF</span>
    </button>
  );
}
