"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useMobile } from "@/scripts/hooks/use-mobile";
import { useLoading } from "@/scripts/hooks/loading-context";

/* ─── Static data ────────────────────────────────────────────────────────── */
const TABS = [
  { label: "Articles", href: "/articles", bg: "#f78a06", color: "#000", height: 115, width: 90, mobileHeight: 20 },
  { label: "Artworks", href: "/artworks", bg: "#0a0a0a", color: "#fff", height: 90, width: 80, mobileHeight: 26 },
] as const;

const DESKTOP_WIDTH = 28;

/* ─── Component ──────────────────────────────────────────────────────────── */
export function SideTabs() {
  const pathname = usePathname();
  const isMobile = useMobile();
  const { isEntryComplete } = useLoading();
  const prefersReduced = useReducedMotion(); // a11y: OS "reduce motion" setting

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const shouldShow = mounted && isEntryComplete;

  /* ─── FIX #4: Stable animation objects — created once, not every render ── */
  const mobileInitial = useMemo(
    () => (prefersReduced ? { opacity: 0 } : { x: -8, opacity: 0 }),
    [prefersReduced],
  );
  const mobileAnimate = useMemo(() => ({ x: 0, opacity: 1 }), []);
  const desktopAnimate = useMemo(() => ({ y: 0, opacity: 1 }), []);

  const desktopInitial = useMemo(
    () => (h: number) => prefersReduced ? { opacity: 0 } : { y: -h, opacity: 0 },
    [prefersReduced],
  );

  /* ─── Shared per-bar transition ──────────────────────────────────────────── */
  const barTransition = (i: number) => ({
    duration: prefersReduced ? 0.1 : 0.55,
    delay: 0.1 * i,
    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  });

  const hoverTransition = { duration: 0.18, ease: "easeOut" as const };

  return (
    <AnimatePresence>
      {shouldShow && (
        isMobile ? (
          /*
           * ── MOBILE ─────────────────────────────────────────────────────────
           * FIX #1: Outer wrapper has NO initial/animate of its own so it
           *         doesn't layer opacity on top of the individual bar opacities
           *         (CSS opacity is multiplicative — double-fade visual glitch).
           *         Only `exit` is set so AnimatePresence can fade-out cleanly
           *         when shouldShow flips to false.
           */
          <motion.div
            key="mobile-tabs"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            style={{
              position: "absolute",
              top: 40,
              left: 0,
              zIndex: 40,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 4,
              pointerEvents: "none",
            }}
          >
            {TABS.map((tab, i) => {
              const isActive = pathname === tab.href;
              return (
                <motion.div
                  key={tab.href}
                  initial={mobileInitial}
                  animate={mobileAnimate}
                  transition={barTransition(i)}
                  /*
                   * FIX #2: willChange removed from static style — it would
                   * sit in GPU memory permanently after animation completes.
                   * Framer Motion already promotes layers internally during
                   * animation via its own compositing logic.
                   */
                  style={{ pointerEvents: "auto" }}
                >
                  <Link
                    href={tab.href}
                    aria-label={`Go to ${tab.label} page`}
                    style={{ textDecoration: "none", display: "block" }}
                  >
                    <motion.div
                      whileHover={prefersReduced ? undefined : { x: 5 }}
                      transition={hoverTransition}
                      style={{
                        width: tab.width,
                        height: tab.mobileHeight,
                        background: tab.bg,
                        borderRadius: "0 3px 3px 0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        outline: isActive ? "1.5px solid #f78a06" : "none",
                        outlineOffset: "-1.5px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 9,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          color: tab.color,
                          fontFamily: "var(--font-plus-jakarta, sans-serif)",
                          textTransform: "uppercase",
                          userSelect: "none",
                          whiteSpace: "nowrap",
                          pointerEvents: "none",
                        }}
                      >
                        {tab.label}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

        ) : (
          /* ── DESKTOP ──────────────────────────────────────────────────────── */
          <motion.div
            key="desktop-tabs"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            style={{
              position: "absolute",
              top: 0,
              left: 5,
              zIndex: 40,
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 5,
              pointerEvents: "none",
            }}
          >
            {TABS.map((tab, i) => {
              const isActive = pathname === tab.href;
              return (
                <motion.div
                  key={tab.href}
                  initial={desktopInitial(tab.height)}
                  animate={desktopAnimate}
                  transition={barTransition(i)}
                  style={{ pointerEvents: "auto" }}
                >
                  <Link
                    href={tab.href}
                    aria-label={`Go to ${tab.label} page`}
                    style={{ textDecoration: "none", display: "block" }}
                  >
                    <motion.div
                      whileHover={prefersReduced ? undefined : { y: 5 }}
                      transition={hoverTransition}
                      style={{
                        width: DESKTOP_WIDTH,
                        height: tab.height,
                        background: tab.bg,
                        borderRadius: "0 0 3px 3px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        outline: isActive ? "1.5px solid #f78a06" : "none",
                        outlineOffset: "-1.5px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 9,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          color: tab.color,
                          fontFamily: "var(--font-plus-jakarta, sans-serif)",
                          textTransform: "uppercase",
                          userSelect: "none",
                          writingMode: "vertical-lr",
                          transform: "rotate(180deg)",
                          whiteSpace: "nowrap",
                          pointerEvents: "none",
                        }}
                      >
                        {tab.label}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )
      )}
    </AnimatePresence>
  );
}
