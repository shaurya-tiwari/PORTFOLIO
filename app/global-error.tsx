"use client";

import { useEffect } from "react";

const CHUNK_ERR_RE =
  /chunk|loading chunk|failed to fetch|load failed|networkerror|rsc|dynamically imported module|importing a module script failed/i;

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Global Error]", error);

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
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          backgroundColor: "#f4f3ef",
          color: "#121212",
          fontFamily: "system-ui, -apple-system, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "420px",
            width: "100%",
            backgroundColor: "#ffffff",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: "16px",
            padding: "28px",
          }}
        >
          <p
            style={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: "rgba(0,0,0,0.45)",
              margin: "0 0 8px",
            }}
          >
            Notice
          </p>
          <h1 style={{ fontSize: "24px", margin: "0 0 8px", fontWeight: 600 }}>
            Page needs a fresh load.
          </h1>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.55,
              color: "rgba(0,0,0,0.65)",
              margin: "0 0 20px",
            }}
          >
            Reloading clears stale cached scripts after recent updates.
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                backgroundColor: "#111111",
                color: "#ffffff",
                border: "none",
                borderRadius: "999px",
                padding: "9px 18px",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Reload page
            </button>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                backgroundColor: "transparent",
                color: "#111111",
                border: "1px solid rgba(0,0,0,0.18)",
                borderRadius: "999px",
                padding: "9px 16px",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
