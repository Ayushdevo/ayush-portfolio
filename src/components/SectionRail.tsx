"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "experience", num: "01", label: "Experience" },
  { id: "lab", num: "02", label: "Workbench" },
  { id: "work", num: "03", label: "Work" },
  { id: "open-source", num: "04", label: "OSS" },
  { id: "capabilities", num: "05", label: "Stack" },
  { id: "about", num: "06", label: "About" },
  { id: "contact", num: "07", label: "Contact" },
];

export function SectionRail() {
  const [active, setActive] = useState("experience");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Chapter index"
      className="no-print fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col gap-2">
        {CHAPTERS.map((ch) => {
          const isCurrent = active === ch.id;
          return (
            <li key={ch.id}>
              <a
                href={`#${ch.id}`}
                className="group flex items-center gap-2 py-0.5 font-mono text-[10px] tracking-[0.08em] transition-colors"
                title={ch.label}
              >
                <span
                  className={`h-px transition-all duration-200 ${
                    isCurrent
                      ? "w-5 bg-accent"
                      : "w-2 bg-border-strong group-hover:w-3.5 group-hover:bg-ink"
                  }`}
                />
                <span
                  className={
                    isCurrent
                      ? "font-semibold text-accent"
                      : "text-ink-muted opacity-0 transition-opacity group-hover:opacity-100"
                  }
                >
                  {ch.num}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
