"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

export type ShowcaseProject = {
  title: string;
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
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const selectIndex = useCallback(
    (index: number) => {
      setActiveIndex((index + projects.length) % projects.length);
    },
    [projects.length]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, idx: number) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        selectIndex(idx + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        selectIndex(idx - 1);
      }
    },
    [selectIndex]
  );

  // ScrollTrigger staggered entrance for the index rows & initial stage
  useEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".proj-row",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        stageRef.current,
        { y: 24, opacity: 0, clipPath: "inset(0% 0% 8% 0%)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.8,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // GSAP layered clip-path wipe when switching active project
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    registerGsap();
    if (prefersReducedMotion()) return;

    const imgWrap = imgWrapRef.current;
    const meta = metaRef.current;
    if (!imgWrap || !meta) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        imgWrap,
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.56,
          ease: GSAP_EASE.sweep,
        },
        0
      )
        .fromTo(
          imgWrap.querySelector("img"),
          { scale: 1.07 },
          { scale: 1, duration: 0.68, ease: GSAP_EASE.editorial },
          0
        )
        .fromTo(
          imgWrap.querySelector(".stage-wash"),
          { scaleX: 1, opacity: 0.9 },
          { scaleX: 0, opacity: 0, duration: 0.55, ease: GSAP_EASE.editorial },
          0.08
        )
        .fromTo(
          meta.querySelectorAll(".meta-step"),
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.05,
            ease: GSAP_EASE.settle,
          },
          0.12
        );
    });

    return () => ctx.revert();
  }, [activeIndex]);

  const active = projects[activeIndex];
  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
    >
      {/* ── Left: Interactive Work Index ── */}
      <div ref={listRef} className="lg:col-span-5 order-2 lg:order-1">
        <div className="flex items-center justify-between pb-3 border-b border-black/[0.14]">
          <span className="font-code text-xs text-black/50 tabular-nums">
            Index ({String(projects.length).padStart(2, "0")})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label="Previous project"
              className="p-1.5 border border-black/[0.14] bg-white text-black/75 hover:border-black hover:bg-black hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label="Next project"
              className="p-1.5 border border-black/[0.14] bg-white text-black/75 hover:border-black hover:bg-black hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
            >
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Projects index"
          className="divide-y divide-black/[0.08] border-b border-black/[0.08]"
        >
          {projects.map((project, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={project.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectIndex(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`proj-row group relative w-full text-left py-4 sm:py-5 pl-4 pr-3 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2 overflow-hidden ${
                  isActive ? "bg-white" : "hover:bg-white/60"
                }`}
              >
                {/* Layered active highlighter rail */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#FB9C28] transition-transform duration-300 origin-top ${
                    isActive ? "scale-y-100" : "scale-y-0 group-hover:scale-y-50"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 right-0 bg-[#FB9C28]/[0.05] origin-left transition-transform duration-300 pointer-events-none ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

                <div className="relative z-[1] flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-code text-xs tabular-nums shrink-0 transition-colors duration-200 ${
                        isActive
                          ? "text-[#d97706] font-medium"
                          : "text-black/40 group-hover:text-black/75"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block font-body text-sm sm:text-base font-semibold leading-snug transition-transform duration-200 motion-reduce:transform-none ${
                          isActive
                            ? "text-black translate-x-0.5"
                            : "text-black/65 group-hover:text-black group-hover:translate-x-0.5"
                        }`}
                      >
                        {project.title}
                      </span>
                      <span className="mt-1 block font-code text-[11px] text-black/45 truncate">
                        {project.tags.slice(0, 4).join(" · ")}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    className={`w-4 h-4 shrink-0 mt-0.5 transition-[color,transform,opacity] duration-200 motion-reduce:transform-none ${
                      isActive
                        ? "text-[#FB9C28] opacity-100"
                        : "text-black/30 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Right: Framed Stage + Full Project Details ── */}
      <div ref={stageRef} className="lg:col-span-7 order-1 lg:order-2">
        <article>
          {/* Architectural screenshot frame with corner registration marks */}
          <div className="relative p-2 sm:p-3 border border-black/[0.12] bg-white">
            <span
              aria-hidden="true"
              className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#FB9C28]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#FB9C28]"
            />
            <div
              ref={imgWrapRef}
              className="group relative aspect-[16/10] w-full bg-[#e9e7e1] overflow-hidden"
            >
              <Image
                key={active.image}
                src={active.image}
                alt={active.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Transition highlighter curtain */}
              <div
                aria-hidden="true"
                className="stage-wash pointer-events-none absolute inset-0 bg-[#FB9C28]/25 origin-right opacity-0 scale-x-0"
              />
            </div>
          </div>

          {/* Metadata + Description + Links directly below frame */}
          <div ref={metaRef} className="pt-6">
            <div className="meta-step flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <span className="font-code text-xs text-[#d97706] tabular-nums">
                Project {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <span className="font-code text-xs text-black/55">
                {active.tags.join(" · ")}
              </span>
            </div>

            <h3 className="meta-step font-editorial text-2xl sm:text-3xl md:text-[2rem] tracking-[-0.02em] leading-tight text-black mb-3">
              {active.title}
            </h3>

            <p className="meta-step font-body text-sm sm:text-base text-black/70 leading-[1.68] max-w-[62ch] mb-6">
              {active.description}
            </p>

            <div className="meta-step flex flex-wrap items-center gap-3 pt-4 border-t border-black/[0.08]">
              <Link
                href={active.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 text-xs sm:text-sm font-medium hover:bg-[#FB9C28] hover:text-black transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <Link
                href={active.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-black/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-black hover:border-black hover:bg-black hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </Link>

              {active.presentationUrl && (
                <Link
                  href={active.presentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-medium text-black/75 underline decoration-[#FB9C28] underline-offset-4 hover:text-black transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Presentation</span>
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
