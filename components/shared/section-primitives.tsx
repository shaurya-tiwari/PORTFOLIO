"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ── Shared Background: concentric rings ─────────────────────────────────────
export function ConcentricRings({ opacity = 0.04 }: { opacity?: number }) {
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

// ── Shared: animated architectural hairline ─────────────────────────────────
export function AnimatedHairline({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: prefersReduced ? 0 : 0.7, ease: EDITORIAL_EASE }}
      className={`h-px w-full bg-black/[0.1] origin-left ${className}`}
    />
  );
}

// ── Shared: editorial clip-path mask reveal ─────────────────────────────────
export function EditorialReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { opacity: 0, y: 18, clipPath: "inset(0 0 18% 0)" }
      }
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: prefersReduced ? 0 : 0.65,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Shared: Newsreader monograph section title ──────────────────────────────
export function EditorialHeading({
  title,
  italicWord,
  subtitle,
  className = "",
}: {
  title: string;
  italicWord?: string;
  subtitle?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={className}>
      <div className="overflow-hidden pb-1">
        <motion.h2
          initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: prefersReduced ? 0 : 0.68, ease: EDITORIAL_EASE }}
          className="font-editorial font-normal tracking-[-0.03em] leading-[1.02] text-black text-4xl sm:text-5xl md:text-6xl"
        >
          {title}
          {italicWord ? (
            <>
              {" "}
              <span className="italic text-[#d97706]">{italicWord}</span>
            </>
          ) : null}
          <span className="text-[#FB9C28]">.</span>
        </motion.h2>
      </div>
      {subtitle && (
        <motion.p
          initial={prefersReduced ? false : { y: 10, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: prefersReduced ? 0 : 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="mt-3 text-sm sm:text-base text-black/60 max-w-md leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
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
