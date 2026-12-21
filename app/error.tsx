"use client";

import { useEffect } from "react";
import Link from "next/link";

const CHUNK_ERR_RE =
  /chunk|loading chunk|failed to fetch|load failed|networkerror|rsc|dynamically imported module|importing a module script failed/i;

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Portfolio Error]", error);

    const msg = error?.message ?? "";
    if (error?.name === "ChunkLoadError" || CHUNK_ERR_RE.test(msg)) {
      try {
        if (!sessionStorage.getItem("__chunk_reload")) {
          sessionStorage.setItem("__chunk_reload", "1");
          window.location.reload();
        }
      } catch {
        // Ignore private browsing storage restrictions
      }
    }
  }, [error]);

  return (
    <main className="min-h-[100svh] bg-[#f4f3ef] text-black flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-2xl border border-black/[0.08] bg-white p-7 shadow-sm">
        <p className="font-code text-[11px] uppercase tracking-[0.14em] text-black/45 mb-2">
          Notice
        </p>
        <h1 className="font-editorial text-3xl tracking-[-0.02em] mb-2">
          Something didn&apos;t load cleanly.
        </h1>
        <p className="font-body text-sm text-black/65 leading-relaxed mb-6">
          This usually happens after a new update while navigating back. A quick reload will restore the latest version.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-black text-white px-5 py-2 font-body text-xs font-medium hover:bg-[#FB9C28] hover:text-black transition-colors"
          >
            Reload page
          </button>
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full border border-black/15 px-4 py-2 font-body text-xs font-medium text-black hover:bg-black/5 transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="font-code text-xs text-black/55 underline underline-offset-4 hover:text-black"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
