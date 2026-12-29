"use client";

import React from "react";

interface BentoJumpButtonProps {
  tab: "eval" | "rag" | "duckdb" | "matcher" | "drift";
  className?: string;
  children: React.ReactNode;
}

export function BentoJumpButton({
  tab,
  className = "",
  children,
}: BentoJumpButtonProps) {
  function handleClick() {
    window.dispatchEvent(new CustomEvent("open-workbench-tab", { detail: tab }));
    document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`cursor-pointer text-left ${className}`}
    >
      {children}
    </button>
  );
}
