"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/data/portfolio";
import { CloseIcon, FileTextIcon, MenuIcon } from "./Icons";

const NAV_ITEMS = [
  { href: "/#experience", label: "Experience" },
  { href: "/#lab", label: "Workbench" },
  { href: "/#work", label: "Work" },
  { href: "/#open-source", label: "Open Source" },
  { href: "/brief", label: "1-Page Brief" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-ink transition-opacity hover:opacity-80"
        >
          <span className="font-serif text-xl font-medium tracking-tight">
            {SITE.name}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted sm:inline">
            AI · LLM · Data
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            className="cursor-pointer rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
            aria-label="Open quick jump command palette"
          >
            Ctrl K
          </button>
          <Link
            href={SITE.resumePath}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-surface-subtle"
          >
            <FileTextIcon className="h-3.5 w-3.5" />
            <span>Resume Builder</span>
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink-secondary transition-colors hover:border-border-strong hover:text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-ink-secondary hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={SITE.resumePath}
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-2 rounded-md border border-border-strong px-3.5 py-2 text-sm font-medium text-ink"
            >
              <FileTextIcon className="h-4 w-4" />
              <span>Generate Resume</span>
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
