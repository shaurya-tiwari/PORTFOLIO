"use client";

import React, { useEffect, useRef } from "react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

// ── GSAP Chapter Rail: indexed section marker with hairline wipe ────────────
export function ChapterRail({
  index,
  label,
  meta,
  dark = false,
  className = "",
}: {
  index: string;
  label: string;
  meta?: string;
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
          start: "top 92%",
          once: true,
        },
      });

      tl.fromTo(
        el.querySelector(".chapter-line"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.75, ease: GSAP_EASE.sweep }
      )
        .fromTo(
          el.querySelector(".chapter-mark"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: GSAP_EASE.editorial },
          "-=0.5"
        )
        .fromTo(
          el.querySelectorAll(".chapter-text"),
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: GSAP_EASE.editorial },
          "-=0.45"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={`mb-10 md:mb-12 ${className}`}>
      <div className="flex items-center justify-between gap-4 pb-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`chapter-text font-code text-[11px] tabular-nums ${
              dark ? "text-[#FB9C28]" : "text-[#d97706]"
            }`}
          >
            {index}
          </span>
          <span
            aria-hidden="true"
            className="chapter-mark inline-block h-[2px] w-7 bg-[#FB9C28] origin-left"
          />
          <span
            className={`chapter-text font-code text-[11px] uppercase tracking-[0.2em] ${
              dark ? "text-white/60" : "text-black/50"
            }`}
          >
            {label}
          </span>
        </div>
        {meta && (
          <span
            className={`chapter-text hidden sm:inline font-code text-[11px] ${
              dark ? "text-white/40" : "text-black/40"
            }`}
          >
            {meta}
          </span>
        )}
      </div>
      <div
        aria-hidden="true"
        className={`chapter-line h-px w-full origin-left ${
          dark ? "bg-white/[0.12]" : "bg-black/[0.1]"
        }`}
      />
    </div>
  );
}

// ── GSAP Heading with Masked Line + Italic Sweep ────────────────────────────
export function GsapHeading({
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
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: GSAP_EASE.editorial,
        }
      );

      const dot = el.querySelector(".gh-dot");
      if (dot) {
        tl.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.2)" },
          "-=0.35"
        );
      }

      const sub = el.querySelector(".gh-sub");
      if (sub) {
        tl.fromTo(
          sub,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.52, ease: GSAP_EASE.settle },
          "-=0.38"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      <h2 className="font-editorial font-normal tracking-[-0.03em] leading-[1.03] text-black text-4xl sm:text-5xl md:text-6xl">
        <span className="inline-block overflow-hidden align-bottom pb-1">
          <span className="gh-line inline-block">{title}</span>
        </span>
        {italicWord ? (
          <>
            {" "}
            <span className="inline-block overflow-hidden align-bottom pb-1">
              <span className="gh-line inline-block italic text-[#d97706]">
                {italicWord}
              </span>
            </span>
          </>
        ) : null}
        <span className="gh-dot inline-block text-[#FB9C28]">.</span>
      </h2>
      {subtitle && (
        <p className="gh-sub mt-3 font-body text-sm sm:text-base text-black/60 max-w-md leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
