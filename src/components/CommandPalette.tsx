"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECTS, SITE } from "@/data/portfolio";
import { ArrowRight, CloseIcon } from "./Icons";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: "experience",
        label: "Experience (MeetIQ · 10x.ai · BreakoutAI)",
        hint: "Section 01 · 3 Internships",
        group: "Navigate",
        action: () => router.push("/#experience"),
      },
      {
        id: "lab",
        label: "Open Interactive AI / ML Lab",
        hint: "Drift · ECG · JD Matcher",
        group: "Navigate",
        action: () => router.push("/#lab"),
      },
      {
        id: "work",
        label: "Selected Work & Case Studies",
        hint: "Section 01",
        group: "Navigate",
        action: () => router.push("/#work"),
      },
      {
        id: "oss",
        label: "Open Source Contributions Ledger",
        hint: "openworker · optax · evidently",
        group: "Navigate",
        action: () => router.push("/#open-source"),
      },
      {
        id: "capabilities",
        label: "Technical Capabilities",
        hint: "Section 03",
        group: "Navigate",
        action: () => router.push("/#capabilities"),
      },
      {
        id: "contact",
        label: "Contact & Hiring Inquiry",
        hint: SITE.email,
        group: "Navigate",
        action: () => router.push("/#contact"),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        hint: p.roleLabel,
        group: "Case Studies",
        action: () => router.push(`/work/${p.slug}`),
      })),
      {
        id: "brief",
        label: "Executive Dossier (Printable 1-Page Brief)",
        hint: "/brief · Forward to VP / Partner",
        group: "Quick Actions",
        action: () => router.push("/brief"),
      },
      {
        id: "llms-txt",
        label: "Open /llms.txt (AI Agent Dossier)",
        hint: "llmstxt.org standard",
        group: "Developer / AI",
        action: () => {
          window.open("/llms.txt", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "api-dossier",
        label: "Open /api/dossier (JSON API)",
        hint: "Machine-readable profile",
        group: "Developer / AI",
        action: () => {
          window.open("/api/dossier", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "llms-full-txt",
        label: "Open /llms-full.txt (Full Dossier)",
        hint: "Complete case studies & rigor",
        group: "Developer / AI",
        action: () => {
          window.open("/llms-full.txt", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "api-health",
        label: "Open /api/health (Corpus Stats)",
        hint: "Live portfolio & RAG metrics",
        group: "Developer / AI",
        action: () => {
          window.open("/api/health", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "rss-feed",
        label: "Open /feed.xml (RSS 2.0 Feed)",
        hint: "Projects & upstream OSS",
        group: "Developer / AI",
        action: () => {
          window.open("/feed.xml", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "vcard",
        label: "Download Contact vCard (.vcf)",
        hint: "RFC 6350 recruiter import",
        group: "Quick Actions",
        action: () => {
          window.open("/contact.vcf", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "copy-email",
        label: "Copy email address",
        hint: SITE.email,
        group: "Quick Actions",
        action: () => {
          void navigator.clipboard?.writeText(SITE.email);
        },
      },
      {
        id: "resume",
        label: "Single-Click Resume Generator (PDF / LaTeX / MD)",
        hint: "/resume · Role-tailored",
        group: "Quick Actions",
        action: () => router.push("/resume"),
      },
      {
        id: "github",
        label: "Open GitHub (@Ayushdevo)",
        hint: "External",
        group: "Links",
        action: () => {
          window.open(SITE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        hint: SITE.linkedinHandle,
        group: "Links",
        action: () => {
          window.open(SITE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ],
    [router]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, search]);

  useEffect(() => {
    function openPalette() {
      setSearch("");
      setActiveIndex(0);
      setOpen(true);
    }
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          openPalette();
        }
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", openPalette);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", openPalette);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  if (!open) return null;

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  function runItem(item: CommandItem) {
    setOpen(false);
    item.action();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/35 px-4 pt-20 backdrop-blur-[2px]"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border-strong bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && filtered[safeIndex]) {
                e.preventDefault();
                runItem(filtered[safeIndex]);
              }
            }}
            placeholder="Jump to a lab, case study, or action..."
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded p-1 text-ink-muted hover:text-ink"
            aria-label="Close command palette"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-ink-muted">
              No matching commands.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(item)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-2.5 text-left text-sm transition-colors ${
                    selected ? "bg-accent-soft text-accent" : "text-ink hover:bg-bg"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{item.label}</p>
                    <p className="truncate font-mono text-[10px] text-ink-muted">
                      {item.group} · {item.hint}
                    </p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
