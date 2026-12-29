"use client";

import { useEffect, useRef } from "react";

interface NodeDef {
  id: string;
  label: string;
  nx: number; // normalized 0..1
  ny: number;
  vx: number;
  vy: number;
  radius: number;
  primary?: boolean;
}

const INITIAL_NODES: Omit<NodeDef, "vx" | "vy">[] = [
  { id: "rag", label: "RAG", nx: 0.68, ny: 0.24, radius: 4, primary: true },
  { id: "evals", label: "Evals", nx: 0.83, ny: 0.18, radius: 4.5, primary: true },
  { id: "rrf", label: "RRF", nx: 0.59, ny: 0.42, radius: 3 },
  { id: "meetiq", label: "MeetIQ", nx: 0.77, ny: 0.41, radius: 4, primary: true },
  { id: "duckdb", label: "DuckDB", nx: 0.91, ny: 0.36, radius: 3.5 },
  { id: "rows", label: "79M+", nx: 0.88, ny: 0.62, radius: 4, primary: true },
  { id: "shap", label: "SHAP", nx: 0.67, ny: 0.63, radius: 3 },
  { id: "psi", label: "PSI/KS", nx: 0.56, ny: 0.72, radius: 3 },
  { id: "abstain", label: "Abstain", nx: 0.75, ny: 0.78, radius: 3.5 },
  { id: "optax", label: "Optax", nx: 0.93, ny: 0.81, radius: 3 },
  { id: "agents", label: "Agents", nx: 0.63, ny: 0.12, radius: 3.5 },
  { id: "evidently", label: "Evidently", nx: 0.48, ny: 0.55, radius: 2.8 },
];

const EDGES: [string, string][] = [
  ["rag", "rrf"],
  ["rag", "evals"],
  ["rag", "agents"],
  ["evals", "meetiq"],
  ["evals", "abstain"],
  ["meetiq", "rrf"],
  ["meetiq", "duckdb"],
  ["duckdb", "rows"],
  ["rows", "optax"],
  ["rows", "shap"],
  ["shap", "psi"],
  ["psi", "evidently"],
  ["abstain", "meetiq"],
  ["abstain", "shap"],
  ["rrf", "evidently"],
  ["agents", "evals"],
  ["evals", "duckdb"],
];

export function AttentionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const nodes: NodeDef[] = INITIAL_NODES.map((n, idx) => ({
      ...n,
      vx: ((idx % 2 === 0 ? 1 : -1) * 0.000035) * (1 + (idx % 3) * 0.35),
      vy: ((idx % 3 === 0 ? 1 : -1) * 0.000028) * (1 + (idx % 2) * 0.45),
    }));

    const pointer = { x: -1, y: -1, active: false };
    let width = 0;
    let height = 0;
    let rafId = 0;
    let t = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.y >= 0 &&
        pointer.x <= rect.width &&
        pointer.y <= rect.height;
    }

    function onLeave() {
      pointer.active = false;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    function drawFrame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      t += 0.009;

      // Update gentle orbital drift
      if (!prefersReduced) {
        for (const n of nodes) {
          n.nx += n.vx;
          n.ny += n.vy;
          if (n.nx < 0.45 || n.nx > 0.96) n.vx *= -1;
          if (n.ny < 0.08 || n.ny > 0.88) n.vy *= -1;
        }
      }

      const byId = new Map<string, NodeDef>();
      for (const n of nodes) byId.set(n.id, n);

      // Compute proximity boost around cursor
      let closestId: string | null = null;
      let closestDist = 140;
      if (pointer.active) {
        for (const n of nodes) {
          const dx = n.nx * width - pointer.x;
          const dy = n.ny * height - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < closestDist) {
            closestDist = d;
            closestId = n.id;
          }
        }
      }

      // Draw delicate attention edges + travelling signal pulses
      for (let i = 0; i < EDGES.length; i++) {
        const [aId, bId] = EDGES[i];
        const a = byId.get(aId);
        const b = byId.get(bId);
        if (!a || !b) continue;

        const ax = a.nx * width;
        const ay = a.ny * height;
        const bx = b.nx * width;
        const by = b.ny * height;

        const highlighted =
          closestId !== null && (aId === closestId || bId === closestId);

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = highlighted
          ? "rgba(27, 67, 198, 0.48)"
          : "rgba(20, 20, 19, 0.09)";
        ctx.lineWidth = highlighted ? 1.35 : 0.85;
        ctx.stroke();

        // Subtle traveling attention token pulse
        if (!prefersReduced && (highlighted || i % 3 === 0)) {
          const prog = (t * (highlighted ? 0.95 : 0.42) + i * 0.27) % 1;
          const px = ax + (bx - ax) * prog;
          const py = ay + (by - ay) * prog;
          ctx.beginPath();
          ctx.arc(px, py, highlighted ? 2.6 : 1.7, 0, Math.PI * 2);
          ctx.fillStyle = highlighted
            ? "rgba(27, 67, 198, 0.85)"
            : "rgba(27, 67, 198, 0.28)";
          ctx.fill();
        }
      }

      // Draw nodes + tiny mono labels
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = "middle";
      for (const n of nodes) {
        const x = n.nx * width;
        const y = n.ny * height;
        const isFocus = n.id === closestId;
        const isLinked =
          closestId !== null &&
          EDGES.some(
            ([a, b]) =>
              (a === closestId && b === n.id) || (b === closestId && a === n.id)
          );

        if (isFocus || n.primary) {
          ctx.beginPath();
          ctx.arc(x, y, isFocus ? 14 : 9, 0, Math.PI * 2);
          ctx.fillStyle = isFocus
            ? "rgba(27, 67, 198, 0.14)"
            : "rgba(27, 67, 198, 0.06)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, isFocus ? n.radius + 1.5 : n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isFocus
          ? "#1b43c6"
          : isLinked
          ? "#1b43c6"
          : n.primary
          ? "rgba(27, 67, 198, 0.72)"
          : "rgba(20, 20, 19, 0.3)";
        ctx.fill();

        // Crisp subtle tag label
        const labelAlpha = isFocus ? 0.95 : isLinked ? 0.8 : 0.42;
        ctx.fillStyle = isFocus
          ? `rgba(27, 67, 198, ${labelAlpha})`
          : `rgba(20, 20, 19, ${labelAlpha})`;
        ctx.fillText(n.label, x + 9, y);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-95 lg:block"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 34%, black 58%, black 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 34%, black 58%, black 100%)",
      }}
    />
  );
}
