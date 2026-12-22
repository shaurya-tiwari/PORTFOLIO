"use client";

import { memo, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import { GsapHeading } from "@/components/shared/gsap-primitives";
import { Highlighter } from "@/components/ui/highlighter";

const EXPERIENCE_TIMELINE = [
  {
    index: "01",
    period: "Jul 2026 — Present",
    active: true,
    company: "Freelance",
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
  },
  {
    index: "02",
    period: "Oct — Dec 2026",
    active: false,
    company: "ROI Gains",
    role: "Web Operations & AI Automation",
    domain: "Noida · Ed-Tech",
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
  },
];

const CERTIFICATIONS = [
  {
    index: "01",
    title: "Internship Completion Certificate",
    issuer: "ROI Gains",
    year: "Dec 2026",
    href: "https://drive.google.com/file/d/1pqE0OoqtMtJb9wLN8Q8XU_woQrd3wvfJ/view?usp=sharing",
  },
  {
    index: "02",
    title: "AI/ML & Generative AI (Bedrock, RAG Pipelines, GenAI Fundamentals)",
    issuer: "AWS",
    year: "2025",
    href: "https://drive.google.com/file/d/1iDbqKgR4bRpb_NWmz9XFzUXPGL38miTt/view?usp=sharing",
  },
  {
    index: "03",
    title: "Introduction to Generative AI",
    issuer: "Google",
    year: "2026",
    href: "https://www.skills.google/public_profiles/ae4b4640-de5b-472f-b02d-5bfc38da8499/badges/27908157?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
  {
    index: "04",
    title: "Foundations of Prompt Engineering",
    issuer: "AWS",
    year: "2026",
    href: "https://drive.google.com/file/d/1HqY5UJUvrajwy6_ZwbiodobYcbmkyKl5/view?usp=sharing",
  },
  {
    index: "05",
    title: "AI for Business Professionals",
    issuer: "HP Foundation",
    year: "2025",
    href: null,
  },
  {
    index: "06",
    title: "Databases for Developers: Foundations (Insert, Update and Delete Review)",
    issuer: "Oracle",
    year: "Verified",
    href: "https://drive.google.com/file/d/1u9zJsBhAHM3dtpPFXOBGqmdkPQpcX9jk/view?usp=sharing",
  },
];

// ── Panel 4: Experience Vertical Ink Timeline ────────────────────────────────
export const ExperiencePanel = memo(() => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    if (window.innerWidth >= 1024 && section.closest("[data-h-panel]")) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-ink-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-track",
            start: "top 80%",
            end: "bottom 70%",
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll(".timeline-entry"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.14,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: ".timeline-track",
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
      className="panel-grad-experience relative w-full overflow-x-clip py-8 sm:py-12 lg:py-0 lg:h-full lg:flex lg:items-center scroll-mt-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="relative">
          <GsapHeading title="Experience" className="mb-6 sm:mb-10" />

          <svg
            aria-hidden="true"
            viewBox="0 0 280 280"
            className="pointer-events-none hidden md:block absolute right-0 top-10 w-[210px] opacity-[0.13]"
            fill="none"
          >
            <circle cx="150" cy="140" r="105" stroke="#111111" strokeWidth="0.85" strokeDasharray="3 6" />
            <circle cx="150" cy="140" r="64" stroke="#FB9C28" strokeWidth="1" />
            <path d="M28 210 C82 145 128 84 228 52" stroke="#111111" strokeWidth="0.95" />
          </svg>

          <div className="timeline-track relative pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute left-[8px] sm:left-[10px] -translate-x-1/2 top-3 bottom-3 w-px bg-black/[0.12]"
            />
            <div
              aria-hidden="true"
              className="timeline-ink-progress origin-top absolute left-[8px] sm:left-[10px] -translate-x-1/2 top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#FB9C28] via-black/45 to-black/15"
            />

            <div className="divide-y divide-black/[0.08]">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <article
                  key={item.index}
                  data-panel-item
                  className={`timeline-entry relative ${
                    idx === 0 ? "pb-6 sm:pb-10 pt-1" : "pt-6 sm:pt-10 pb-2"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[16px] sm:-left-[30px] -translate-x-1/2 top-2 sm:top-2.5 flex items-center justify-center rounded-full bg-white ${
                      item.active
                        ? "w-[15px] h-[15px] sm:w-[19px] sm:h-[19px] border border-[#FB9C28]"
                        : "w-[13px] h-[13px] sm:w-[17px] sm:h-[17px] border border-black/45"
                    }`}
                  >
                    <span
                      className={`rounded-full ${
                        item.active
                          ? "w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#FB9C28]"
                          : "w-1 h-1 sm:w-1.5 sm:h-1.5 bg-black/70"
                      }`}
                    />
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 md:gap-8 items-start">
                    <div className="md:col-span-4 space-y-1">
                      <div className="flex items-center gap-2 font-code text-[10.5px] sm:text-xs text-black/50 tabular-nums">
                        <span className="text-[#d97706] font-semibold">{item.index}</span>
                        <span>·</span>
                        <span>{item.period}</span>
                      </div>
                      <p className="font-body text-xs sm:text-[13px] font-medium text-black/65">
                        {item.role}
                      </p>
                      <p className="font-code text-[10.5px] sm:text-[11px] text-black/45 pt-0.5">
                        {item.domain}
                      </p>
                    </div>

                    <div className="md:col-span-8">
                      <h3 className="font-editorial text-xl sm:text-3xl tracking-[-0.02em] text-black leading-[1.1] mb-2">
                        {item.company}
                      </h3>

                      <p className="font-body text-xs sm:text-[14.5px] text-black/72 leading-[1.6] sm:leading-[1.7] max-w-[56ch]">
                        {item.summary}
                      </p>

                      {item.href && (
                        <div className="mt-3">
                          <Link
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-1.5 font-code text-[11px] sm:text-xs text-black underline decoration-black/25 underline-offset-4 hover:text-[#d97706] hover:decoration-[#d97706] transition-colors"
                          >
                            <span>{item.domain}</span>
                            <ArrowUpRight
                              className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
ExperiencePanel.displayName = "ExperiencePanel";

// ── Panel 5: Verified Certifications List (separate full panel on desktop) ───
export const CertificationsPanel = memo(() => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    if (window.innerWidth >= 1024 && section.closest("[data-h-panel]")) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll(".cert-row"),
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: ".cert-list",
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
      id="certifications"
      className="panel-grad-certifications relative w-full overflow-x-clip py-8 sm:py-12 lg:py-0 lg:h-full lg:flex lg:items-center scroll-mt-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16">
        <GsapHeading title="Certifications" className="mb-5 sm:mb-8 md:mb-10" />

        <div className="cert-list border-t border-black/[0.12] divide-y divide-black/[0.08]">
          {CERTIFICATIONS.map((cert) => {
            const inner = (
              <>
                <span className="font-code text-[10.5px] sm:text-xs text-black/40 group-hover:text-[#d97706] transition-colors tabular-nums">
                  {cert.index}
                </span>

                <div className="min-w-0 pr-2">
                  <h3 className="font-body text-xs sm:text-[15px] font-medium text-black leading-snug group-hover:text-black">
                    {cert.title}
                  </h3>
                  <p className="sm:hidden font-code text-[10px] text-black/50 mt-0.5">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>

                <span className="hidden sm:block font-code text-xs text-black/55">
                  {cert.issuer} · {cert.year}
                </span>

                <div className="flex items-center justify-end">
                  {cert.href ? (
                    <span className="inline-flex items-center gap-1 font-code text-[10.5px] sm:text-xs text-black underline decoration-black/25 underline-offset-4 group-hover:text-[#d97706] group-hover:decoration-[#d97706] transition-colors">
                      <span className="hidden sm:inline">Certificate</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  ) : (
                    <span className="font-code text-[10.5px] sm:text-xs text-black/35">
                      {cert.year}
                    </span>
                  )}
                </div>
              </>
            );

            return cert.href ? (
              <Link
                key={cert.index}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                data-panel-item
                className="cert-row group grid grid-cols-[24px_1fr_auto] sm:grid-cols-[36px_1fr_180px_115px] gap-x-3 sm:gap-x-6 items-center py-3 sm:py-4 px-1.5 sm:px-2.5 -mx-1.5 sm:-mx-2.5 rounded-lg hover:bg-white/70 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
              >
                {inner}
              </Link>
            ) : (
              <div
                key={cert.index}
                data-panel-item
                className="cert-row group grid grid-cols-[24px_1fr_auto] sm:grid-cols-[36px_1fr_180px_115px] gap-x-3 sm:gap-x-6 items-center py-3 sm:py-4 px-1.5 sm:px-2.5 -mx-1.5 sm:-mx-2.5"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
CertificationsPanel.displayName = "CertificationsPanel";
