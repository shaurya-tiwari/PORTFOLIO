"use client";

import { memo, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import {
  GsapHeading,
  ParallaxLayer,
} from "@/components/shared/gsap-primitives";
import { Highlighter } from "@/components/ui/highlighter";

const PRACTICE = [
  {
    index: "01.",
    period: "Jul 2026 — Present",
    partner: "Freelance",
    role: "Full-Stack Developer",
    domain: "hayateyecare.in",
    href: "https://hayateyecare.in",
    summary: (
      <>
        End-to-end production website built for{" "}
        <Link
          href="https://hayateyecare.in"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-black/25 underline-offset-4 hover:decoration-[#d97706] hover:text-black transition-colors"
        >
          <Highlighter color="neon" delay={100}>
            Hayat Eye Care &amp; Opticals
          </Highlighter>
        </Link>
        —combining Next.js, Cloudinary delivery, SEO, and automated CI/CD deploys.
      </>
    ),
    offset: -14,
  },
  {
    index: "02.",
    period: "Oct – Dec 2026",
    partner: "ROI Gains",
    role: "Web Operations & AI Automation",
    domain: "Noida · Ed-Tech Platform",
    href: null,
    summary: (
      <>
        Worked closely with{" "}
        <Highlighter color="orange" delay={140} layer={1}>
          engineering &amp; leadership
        </Highlighter>{" "}
        on live platform stability, backend bug resolution, and operational AI workflows.
      </>
    ),
    offset: 16,
  },
];

export const Experience = memo(() => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll(".practice-item"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: ".practice-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll(".studio-portal"),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: ".portal-grid",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full bg-white overflow-x-clip py-14 md:py-20 scroll-mt-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* ── Experience Section ── */}
        <div className="pb-14 md:pb-20 border-b border-black/[0.08]">
          <GsapHeading title="Experience" className="mb-8 md:mb-10" />

          <div className="practice-grid grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {PRACTICE.map((item) => (
              <ParallaxLayer key={item.index} offset={item.offset}>
                <article className="practice-item h-full flex flex-col justify-between rounded-[20px] border border-black/[0.08] bg-[#f7f6f3] p-5 sm:p-7 transition-colors duration-300 hover:border-black/25">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-4 pb-3 border-b border-black/[0.08]">
                      <span className="font-code text-xs text-black/45 tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-code text-xs text-black/50">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl sm:text-2xl tracking-[-0.02em] text-black leading-snug mb-1">
                      {item.partner}
                    </h3>
                    <p className="font-body text-xs text-black/45 mb-3">
                      {item.role}
                    </p>

                    <p className="font-body text-[13px] sm:text-sm text-black/70 leading-[1.65] mb-5">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.08] flex items-center justify-between text-xs">
                    {item.href ? (
                      <>
                        <Link
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-code text-black/75 underline decoration-black/25 underline-offset-4 hover:text-[#d97706] hover:decoration-[#d97706] transition-colors"
                        >
                          {item.domain}
                        </Link>
                        <Link
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-black/20 px-3 py-1 font-body font-medium text-black hover:bg-black hover:text-white transition-colors duration-200"
                        >
                          <span>Visit live</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      </>
                    ) : (
                      <span className="font-code text-black/55">{item.domain}</span>
                    )}
                  </div>
                </article>
              </ParallaxLayer>
            ))}
          </div>
        </div>

        {/* ── Beyond Code: Compact Artworks & Articles Cards (no tall stretching on mobile) ── */}
        <div className="pt-14 md:pt-20">
          <GsapHeading title="Artworks & Writing" className="mb-8 md:mb-10" />

          <div className="portal-grid grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Artworks — Light Tinted Editorial Card with monochrome vector line study */}
            <ParallaxLayer offset={-12} className="md:col-span-7">
              <Link
                href="/artworks"
                className="studio-portal group relative flex flex-col justify-between h-full rounded-[20px] border border-black/[0.09] bg-gradient-to-br from-[#eef4ea] via-[#f5f6f0] to-[#ebeae4] text-black p-6 sm:p-8 overflow-hidden transition-all duration-300 hover:border-black/25 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 220"
                  className="pointer-events-none hidden sm:block absolute right-[-10px] top-4 w-[240px] md:w-[290px] opacity-30 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-45"
                  fill="none"
                >
                  <circle cx="250" cy="110" r="88" stroke="#111111" strokeWidth="0.9" strokeDasharray="3 5" />
                  <circle cx="250" cy="110" r="56" stroke="#FB9C28" strokeWidth="1" />
                  <path
                    d="M110 185 C155 140 190 70 245 48 C295 28 335 72 318 122 C304 164 252 178 214 146"
                    stroke="#111111"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between text-xs font-code text-black/45 mb-8">
                  <span>/artworks</span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-editorial text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.1] text-black mb-2 max-w-md">
                    Charcoal portraits &amp; ink studies.
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-black/65 max-w-md mb-5 leading-relaxed">
                    Portrait drawings and mythology studies in graphite and ink.
                  </p>

                  <span className="inline-flex items-center gap-2 rounded-full bg-[#19301e] px-4 py-1.5 font-body text-xs font-medium text-white group-hover:bg-[#FB9C28] group-hover:text-black transition-colors duration-200">
                    <span>Open gallery</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </ParallaxLayer>

            {/* Articles — Compact Matte Paper Card */}
            <ParallaxLayer offset={14} className="md:col-span-5">
              <Link
                href="/articles"
                className="studio-portal group flex flex-col justify-between h-full rounded-[20px] border border-black/[0.09] bg-[#f4f3ef] text-black p-6 sm:p-8 transition-all duration-300 hover:border-black/30 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4"
              >
                <div className="text-xs font-code text-black/45 mb-8">
                  /articles
                </div>

                <div>
                  <h3 className="font-editorial text-xl sm:text-2xl tracking-[-0.02em] text-black leading-snug mb-2">
                    How Your Brain Actually Finds Clarity.
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-black/60 leading-relaxed mb-5">
                    Essays on cognitive psychology, focus, and craft.
                  </p>

                  <span className="inline-flex items-center gap-2 rounded-full bg-[#141619] px-4 py-1.5 font-body text-xs font-medium text-white group-hover:bg-[#FB9C28] group-hover:text-black transition-colors duration-200">
                    <span>Read essays</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </ParallaxLayer>
          </div>
        </div>
      </div>
    </section>
  );
});
Experience.displayName = "Experience";
