"use client";

import { memo, useEffect, useRef } from "react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import { ChapterRail, GsapHeading } from "@/components/shared/gsap-primitives";
import { Highlighter } from "@/components/ui/highlighter";

const experiences = [
  {
    id: "freelance-hayate-2026",
    period: "Jul 2026 – Present",
    title: "Freelance Full-Stack Developer",
    company: "Self-Employed · hayateyecare.in",
    bullets: [
      <>
        Built a responsive website for{" "}
        <Highlighter color="neon" delay={120}>
          Hayat Eye Care &amp; Opticals
        </Highlighter>{" "}
        (hayateyecare.in) end-to-end using Next.js.
      </>,
      "Implemented on-page SEO and Cloudinary-based image delivery to boost search visibility and page speed.",
      "Maintain the site and deploy updates through a GitHub Actions CI/CD pipeline.",
    ],
  },
  {
    id: "roi-gains-2026",
    period: "Oct 2026 – Dec 2026",
    title: "Web Operations & AI Automation Intern",
    company: "ROI Gains · Noida",
    bullets: [
      <>
        Managed and updated the website of an ed-tech company
        (ecom.growwithankitsaraswat.com), working directly with the{" "}
        <Highlighter color="orange" delay={180} layer={1}>
          team and the CEO
        </Highlighter>
        .
      </>,
      "Uploaded videos, course content, and files to the learning platform, and fixed backend bugs and website errors.",
      "Supported AI automation workflows used in company operations and handled user queries and account issues via email.",
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: "Internship Completion Certificate",
    issuer: "ROI Gains",
    year: "Dec 2026",
  },
  {
    title:
      "AI/ML & Generative AI (Bedrock, RAG Pipelines, GenAI Fundamentals)",
    issuer: "AWS",
    year: "2025",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google",
    year: "2026",
  },
  {
    title: "Foundations of Prompt Engineering",
    issuer: "AWS",
    year: "2026",
  },
  {
    title: "AI for Business Professionals",
    issuer: "HP Foundation",
    year: "2025",
  },
  {
    title:
      "Databases for Developers: Foundations (Insert, Update and Delete Review)",
    issuer: "Oracle",
    year: "Verified",
  },
];

export const Experience = memo(() => {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const railProgressRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    const list = listRef.current;
    const rail = railProgressRef.current;
    const certs = certsRef.current;
    if (!section || !list || !rail || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Scrubbed vertical orange progress rail
      gsap.fromTo(
        rail,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 78%",
            end: "bottom 65%",
            scrub: 0.45,
          },
        }
      );

      // Experience cards & milestone markers reveal layer by layer
      const items = list.querySelectorAll<HTMLElement>(".exp-article");
      items.forEach((item, idx) => {
        const dot = item.querySelector(".exp-dot");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 86%",
            once: true,
          },
          delay: idx * 0.06,
        });

        if (dot) {
          tl.fromTo(
            dot,
            { scale: 0, backgroundColor: "#ffffff" },
            {
              scale: 1,
              backgroundColor: "#FB9C28",
              duration: 0.4,
              ease: "back.out(2)",
            }
          );
        }

        tl.fromTo(
          item.querySelectorAll(".exp-layer"),
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: GSAP_EASE.editorial,
          },
          "-=0.25"
        );
      });

      // Certifications hairline & staggered rows
      if (certs) {
        const certTl = gsap.timeline({
          scrollTrigger: {
            trigger: certs,
            start: "top 86%",
            once: true,
          },
        });

        certTl
          .fromTo(
            certs.querySelector(".certs-rule"),
            { scaleX: 0 },
            { scaleX: 1, duration: 0.7, ease: GSAP_EASE.sweep }
          )
          .fromTo(
            certs.querySelectorAll(".cert-row"),
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: GSAP_EASE.settle,
            },
            "-=0.4"
          );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full bg-white overflow-x-clip py-20 md:py-28 scroll-mt-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <ChapterRail
          index="03"
          label="Experience"
          meta="Jul 2026 – Present"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* ── Sticky Left Editorial Margin ── */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <GsapHeading
              title="Work"
              italicWord="Experience"
              subtitle="Production client websites, automated deployment pipelines, and AI operations in live environments."
            />
            <div className="mt-8 pt-5 border-t border-black/[0.08] hidden lg:flex flex-col gap-1.5 font-code text-xs text-black/45">
              <span className="inline-flex items-center gap-2 text-black/80">
                <span className="w-2 h-2 bg-[#FB9C28]" aria-hidden="true" />
                <span>2 Active &amp; Recent Roles</span>
              </span>
              <span>6 Verified Certifications</span>
            </div>
          </div>

          {/* ── Right Scroll-Scrubbed Ledger ── */}
          <div className="lg:col-span-8">
            <div ref={listRef} className="relative">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[4px] w-px bg-black/[0.12]"
              />
              <div
                ref={railProgressRef}
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[3.5px] w-[2px] bg-[#FB9C28] origin-top"
              />

              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="exp-article group relative pl-8 sm:pl-10 pb-10 last:pb-2 border-b border-black/[0.08] last:border-b-0 mb-8 last:mb-0"
                >
                  {/* Milestone marker dot */}
                  <span
                    aria-hidden="true"
                    className="exp-dot absolute left-0 top-[7px] w-[9px] h-[9px] border border-[#FB9C28] bg-[#FB9C28]"
                  />

                  <div className="exp-layer flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <span className="font-code text-xs text-[#d97706] tabular-nums">
                      {exp.period}
                    </span>
                    <span className="font-code text-xs text-black/45">
                      {exp.company}
                    </span>
                  </div>

                  <h3 className="exp-layer font-editorial text-2xl sm:text-3xl tracking-[-0.02em] text-black mb-4">
                    {exp.title}
                  </h3>

                  <ul className="exp-layer space-y-2.5 font-body text-sm sm:text-[15px] text-black/70 leading-[1.68] list-disc pl-4">
                    {exp.bullets.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* ── Certifications Ledger ── */}
            <div ref={certsRef} className="mt-14 pt-10 border-t border-black">
              <div className="flex items-baseline justify-between gap-4 pb-4">
                <h3 className="font-editorial text-2xl sm:text-3xl tracking-[-0.02em] text-black">
                  Certifications
                </h3>
                <span className="font-code text-xs text-black/45 tabular-nums">
                  {String(CERTIFICATIONS.length).padStart(2, "0")} verified
                </span>
              </div>

              <div
                aria-hidden="true"
                className="certs-rule h-px w-full bg-black/[0.12] origin-left"
              />

              <div className="divide-y divide-black/[0.08]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="cert-row group relative grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] items-baseline gap-1 sm:gap-6 py-4 px-2 -mx-2 overflow-hidden transition-colors duration-200 hover:bg-[#f7f6f3]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#FB9C28] scale-y-0 origin-top transition-transform duration-200 group-hover:scale-y-100"
                    />
                    <p className="font-body text-sm font-medium text-black/85">
                      {cert.title}
                    </p>
                    <span className="font-code text-xs text-black/55">
                      {cert.issuer}
                    </span>
                    <span className="font-code text-xs text-black/45 tabular-nums sm:text-right">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
Experience.displayName = "Experience";
