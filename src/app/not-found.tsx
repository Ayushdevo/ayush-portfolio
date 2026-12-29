import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <Header />
      <main className="mx-auto flex flex-1 max-w-3xl flex-col items-start justify-center px-6 py-24 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
          404 · Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-3 text-base text-ink-secondary">
          The route may have moved as part of the portfolio redesign. Head back
          home to explore the latest case studies and open-source work.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center rounded-md bg-ink px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent"
        >
          Return home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
