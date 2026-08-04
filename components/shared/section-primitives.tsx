"use client";

import React from "react";
import { motion } from "framer-motion";

// ── Shared Background: concentric rings ─────────────────────────────────────
export function ConcentricRings({ opacity = 0.045 }: { opacity?: number }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {[120, 240, 360, 480, 600, 720, 860].map((r) => (
        <circle
          key={r}
          cx="50%"
          cy="50%"
          r={r}
          fill="none"
          stroke="black"
          strokeWidth="0.6"
          style={{ opacity }}
        />
      ))}
    </svg>
  );
}

// ── Shared: vertical thin-line grid ─────────────────────────────────────────
export function ThinGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(0,0,0,0.035) 0px, rgba(0,0,0,0.035) 1px, transparent 1px, transparent 80px)",
      }}
    />
  );
}

// ── Section label — large rotated background word ────────────────────────────
export function SectionMark({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none select-none absolute left-0 top-0 font-black uppercase text-black/[0.04] leading-none"
      style={{
        fontSize: "clamp(6rem, 14vw, 13rem)",
        writingMode: "vertical-rl",
        transform: "translateX(-28%)",
        letterSpacing: "-0.04em",
        lineHeight: 1,
      }}
    >
      {label}
    </span>
  );
}
