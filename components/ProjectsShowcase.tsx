"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

export type ShowcaseProject = {
  title: string;
  discipline?: string;
  tagline?: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  repoUrl: string;
  presentationUrl?: string;
};

interface ProjectsShowcaseProps {
  projects: ShowcaseProject[];
  defaultIndex?: number;
}

export function ProjectsShowcase({
  projects,
  defaultIndex = 0,
}: ProjectsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  const frameRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const active = projects[activeIndex] ?? projects[0];

  // Scroll entrance + subtle desktop depth parallax
  useEffect(() => {
    registerGsap();
    const frame = frameRef.current;
    if (!frame || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { y: 26, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: frame,
            start: "top 86%",
            once: true,
          },
        }
      );

      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          frame,
          { y: 14 },
          {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          }
        );
      });
    }, frame);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Clip wipe + settle when switching projects (fast, fluid response on hover)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    registerGsap();
    if (prefersReducedMotion()) return;

    const imgWrap = imgWrapRef.current;
    const details = detailsRef.current;
    if (!imgWrap || !details) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
      tl.fromTo(
        imgWrap,
        { opacity: 0.72, clipPath: "inset(0% 0% 6% 0%)" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.3,
          ease: GSAP_EASE.sweep,
        },
        0
      )
        .fromTo(
          imgWrap.querySelector("img"),
          { scale: 1.035 },
          { scale: 1, duration: 0.38, ease: GSAP_EASE.editorial },
          0
        )
        .fromTo(
          details.querySelectorAll(".project-step"),
          { y: 6, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.26,
            stagger: 0.025,
            ease: GSAP_EASE.settle,
          },
          0.03
        );
    });

    return () => ctx.revert();
  }, [activeIndex]);

  const handleHoverSelect = (
    e: PointerEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.pointerType !== "touch" && activeIndex !== idx) {
      setActiveIndex(idx);
    }
  };

  if (!active) return null;

  return (
    <div
      ref={frameRef}
      className="rounded-[16px] sm:rounded-[24px] lg:rounded-[28px] border border-white/85 bg-[#f2f1ec]/90 md:bg-[#f2f1ec]/80 md:backdrop-blur-2xl p-1.5 sm:p-3 lg:p-4 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.06]"
    >
      <div className="flex flex-row gap-1.5 sm:gap-3 lg:gap-4 items-stretch">
        {/* ── LEFT: Clean Project List (Same side-by-side layout on Phone & PC, scaled for phone) ── */}
        <aside
          role="tablist"
          aria-label="Project list"
          className="flex w-[104px] sm:w-[180px] md:w-[220px] lg:w-[275px] shrink-0 flex-col justify-center gap-1 sm:gap-1.5 p-0.5 sm:p-1.5 select-none"
        >
          {projects.map((p, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={p.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onPointerEnter={(e) => handleHoverSelect(e, idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group w-full flex items-center justify-between gap-1.5 sm:gap-3 px-2 py-2 sm:px-3 sm:py-2.5 lg:px-3.5 lg:py-3 rounded-xl lg:rounded-2xl text-left cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "bg-white shadow-[0_4px_16px_-4px_rgba(0,0,0,0.09)]"
                    : "hover:bg-white/50"
                }`}
              >
                <div className="flex items-start gap-1.5 sm:gap-2.5 lg:gap-3 min-w-0">
                  <span
                    className={`mt-0.5 font-code text-[9px] sm:text-[10.5px] lg:text-[11px] tabular-nums shrink-0 ${
                      isSelected
                        ? "text-[#d97706] font-semibold"
                        : "text-black/35 group-hover:text-black/55"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block font-body text-[10.5px] sm:text-xs lg:text-[13.5px] leading-[1.25] line-clamp-2 sm:line-clamp-none sm:truncate ${
                        isSelected
                          ? "font-semibold text-black"
                          : "font-medium text-black/70 group-hover:text-black"
                      }`}
                    >
                      {p.title}
                    </span>
                    {p.discipline && (
                      <span className="hidden sm:block font-body text-[10px] lg:text-[11px] text-black/45 truncate mt-0.5">
                        {p.discipline}
                      </span>
                    )}
                  </div>
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className={`hidden sm:inline-block w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                    isSelected
                      ? "text-black opacity-100 translate-x-0"
                      : "text-black/30 opacity-0 group-hover:opacity-100"
                  }`}
                />
              </button>
            );
          })}
        </aside>

        {/* ── RIGHT: Crisp White & Soft Sage Project About + Preview ── */}
        <div className="relative flex-1 min-w-0 overflow-hidden rounded-[12px] sm:rounded-[18px] lg:rounded-[22px] border border-black/[0.07] bg-gradient-to-br from-white via-[#fcfcfa] to-[#eef4ea]/65 p-2.5 sm:p-5 md:p-6 lg:p-8 shadow-[0_10px_34px_-18px_rgba(0,0,0,0.08)]">
          {/* Subtle light contour lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 240"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30 text-[#97af90]"
            fill="none"
          >
            <circle cx="320" cy="70" r="105" stroke="currentColor" strokeWidth="1" />
            <circle cx="320" cy="70" r="70" stroke="currentColor" strokeWidth="1" />
            <circle cx="320" cy="70" r="35" stroke="currentColor" strokeWidth="1" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 md:gap-6 lg:gap-7 items-center">
            {/* Project About Copy */}
            <div ref={detailsRef} className="md:col-span-6 order-2 md:order-1">
              {active.discipline && (
                <span className="project-step inline-block font-code text-[8.5px] sm:text-[10.5px] lg:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#28472e]/75 mb-0.5 sm:mb-1.5">
                  {active.discipline}
                </span>
              )}

              <h3 className="project-step font-editorial text-base sm:text-2xl md:text-[1.85rem] lg:text-[2.1rem] tracking-[-0.025em] leading-[1.08] text-black mb-1 sm:mb-2.5">
                {active.title}
              </h3>

              <p className="project-step font-body text-[10px] sm:text-xs lg:text-sm text-black/72 leading-[1.42] sm:leading-[1.68] line-clamp-3 sm:line-clamp-none mb-2 sm:mb-4 max-w-[46ch]">
                {active.description}
              </p>

              {/* Tech Stack */}
              <div className="project-step flex flex-wrap gap-1 sm:gap-1.5 mb-2.5 sm:mb-5">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/[0.09] bg-white/85 px-1.5 py-0.5 sm:px-2.5 font-code text-[8.5px] sm:text-[10px] lg:text-[10.5px] text-black/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="project-step flex flex-wrap items-center gap-1.5 sm:gap-2">
                <Link
                  href={active.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-black text-white px-2.5 py-1 sm:px-4 sm:py-2 font-body text-[9.5px] sm:text-xs font-medium hover:bg-[#FB9C28] hover:text-black transition-colors duration-200"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                </Link>

                <Link
                  href={active.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white/90 border border-black/[0.12] px-2.5 py-1 sm:px-4 sm:py-2 font-body text-[9.5px] sm:text-xs font-medium text-black hover:bg-white transition-colors"
                >
                  <Github className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                  <span>Source</span>
                </Link>

                {active.presentationUrl && (
                  <Link
                    href={active.presentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 px-1.5 py-1 font-body text-[9.5px] sm:text-xs font-medium text-black/70 hover:text-black underline underline-offset-4"
                  >
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                    <span>Deck</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Medium Project Preview */}
            <div className="md:col-span-6 order-1 md:order-2">
              <div
                ref={imgWrapRef}
                className="relative aspect-[16/10] w-full max-h-[120px] sm:max-h-[200px] md:max-h-[260px] mx-auto rounded-lg sm:rounded-xl border border-black/[0.09] bg-white overflow-hidden shadow-[0_14px_34px_-16px_rgba(0,0,0,0.18)]"
              >
                <Image
                  key={active.image}
                  src={active.image}
                  alt={active.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 62vw, 440px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
