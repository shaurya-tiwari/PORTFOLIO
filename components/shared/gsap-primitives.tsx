"use client";

import React, { useEffect, useRef } from "react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

// ── Unified Swiss Section Heading (compact, clean, Contact-me rhythm) ─────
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

// ── GSAP Parallax Depth Layer (smooth desktop scrub, safe static on mobile) ───
export function ParallaxLayer({
  children,
  offset = 40,
  desktopOnly = true,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  desktopOnly?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    const query = desktopOnly ? "(min-width: 1024px)" : "(min-width: 1px)";

    mm.add(query, () => {
      gsap.fromTo(
        el,
        { y: offset * 0.45 },
        {
          y: -offset * 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    });

    return () => mm.revert();
  }, [offset, desktopOnly]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
