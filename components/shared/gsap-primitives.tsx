"use client";

import React, { useEffect, useRef } from "react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

// ── Unified Swiss Section Heading (clean solid typography, zero clutter) ─────
export function GsapHeading({
  title,
  italicWord,
  subtitle,
  dark = false,
  className = "",
}: {
  title: string;
  italicWord?: string;
  subtitle?: string;
  dark?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    // On desktop horizontal panels, the single gallery controller triggers reveals
    if (window.innerWidth >= 1024 && el.closest("[data-h-panel]")) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });

      tl.fromTo(
        el.querySelectorAll(".gh-line"),
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          ease: GSAP_EASE.editorial,
        }
      );

      const sub = el.querySelector(".gh-sub");
      if (sub) {
        tl.fromTo(
          sub,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: GSAP_EASE.settle },
          "-=0.35"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className={`pb-2.5 sm:pb-3.5 border-b ${
        dark ? "border-white/[0.12]" : "border-black/[0.08]"
      } ${className}`}
    >
      <div className="overflow-hidden">
        <h2
          data-panel-item
          className={`gh-line font-body font-bold tracking-[-0.04em] leading-[1.02] text-[1.6rem] sm:text-4xl md:text-[2.75rem] ${
            dark ? "text-white" : "text-black"
          }`}
        >
          {title}
          {italicWord ? ` ${italicWord}` : ""}
        </h2>
      </div>
      {subtitle && (
        <p
          data-panel-item
          className={`gh-sub mt-2 font-body text-xs sm:text-sm max-w-lg leading-relaxed ${
            dark ? "text-white/60" : "text-black/55"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
