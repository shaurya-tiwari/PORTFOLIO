"use client";

import React, { useEffect, useRef } from "react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

interface HighlighterProps {
  children: React.ReactNode;
  color?: "sky" | "peach" | "neon" | "orange";
  delay?: number;
  /** Optional layer index to stagger multiple highlighters sequentially */
  layer?: number;
}

export function Highlighter({
  children,
  color = "neon",
  delay = 0,
  layer = 0,
}: HighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;

    const baseLayer = el.querySelector<HTMLElement>(".highlight-layer-base");
    const accentLayer = el.querySelector<HTMLElement>(".highlight-layer-accent");
    if (!baseLayer || !accentLayer) return;

    if (prefersReducedMotion()) {
      gsap.set([baseLayer, accentLayer], { scaleX: 1, opacity: 1 });
      return;
    }
    // Inside desktop horizontal panels, the single gallery controller triggers marker sweeps
    if (window.innerWidth >= 1024 && el.closest("[data-h-panel]")) return;

    const totalDelay = delay / 1000 + layer * 0.14;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
        delay: totalDelay,
      });

      // Layer 1: broader soft marker wash
      tl.fromTo(
        baseLayer,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.62,
          ease: GSAP_EASE.sweep,
        }
      )
        // Layer 2: tighter saturated bottom stroke following right behind
        .fromTo(
          accentLayer,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.54,
            ease: GSAP_EASE.editorial,
          },
          "-=0.4"
        );
    }, el);

    return () => ctx.revert();
  }, [delay, layer]);

  return (
    <span ref={ref} className={`highlight-wrapper ${color}`}>
      <span aria-hidden="true" className="highlight-layer highlight-layer-base" />
      <span aria-hidden="true" className="highlight-layer highlight-layer-accent" />
      <span className="relative z-[1]">{children}</span>
    </span>
  );
}
