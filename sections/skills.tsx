"use client";

import React, { useEffect, useRef } from "react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import { GsapHeading } from "@/components/shared/gsap-primitives";

const CAPABILITIES = [
  {
    index: "01.",
    title: "AI & ML",
    items: ["Machine Learning", "NLP", "Computer Vision", "OpenCV", "YOLOv8", "DeepSORT"],
  },
  {
    index: "02.",
    title: "GenAI & LLMs",
    items: ["LLMs", "RAG", "LangChain", "FAISS", "Hugging Face", "Prompt Engineering"],
  },
  {
    index: "03.",
    title: "Backend & APIs",
    items: ["Node.js", "FastAPI", "Socket.io", "REST APIs", "SQL"],
  },
  {
    index: "04.",
    title: "Frontend & Web",
    items: ["Next.js", "React", "JavaScript", "On-Page SEO"],
  },
  {
    index: "05.",
    title: "DevOps & Tools",
    items: ["Git", "GitHub Actions (CI/CD)", "Docker", "Render", "Streamlit", "Cloudinary"],
  },
  {
    index: "06.",
    title: "Languages & Core CS",
    items: ["Python", "JavaScript", "Java", "SQL", "Data Structures & Algorithms"],
  },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    if (window.innerWidth >= 1024 && section.closest("[data-h-panel]")) return;

    const ctx = gsap.context(() => {
      const rows = section.querySelectorAll<HTMLElement>(".cap-row");

      gsap.fromTo(
        rows,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.58,
          stagger: 0.06,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: section.querySelector(".cap-grid"),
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
      id="skills"
      className="panel-grad-skills relative w-full overflow-x-clip py-8 sm:py-12 lg:py-0 lg:h-full lg:flex lg:items-center scroll-mt-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16">
        <GsapHeading title="Tech Stack & Skills" className="mb-5 sm:mb-8 md:mb-10" />

        <div className="cap-grid grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-10 gap-y-4 sm:gap-y-9">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              data-panel-item
              className="cap-row group pt-2.5 sm:pt-4 border-t border-black/[0.14] hover:border-[#FB9C28] transition-colors duration-200"
            >
              <div className="flex items-baseline justify-between gap-1.5 mb-1 sm:mb-2">
                <h3 className="font-editorial text-[14px] sm:text-xl md:text-2xl text-black tracking-[-0.015em] leading-snug">
                  {cap.title}
                </h3>
                <span className="font-code text-[10px] sm:text-xs text-black/40 group-hover:text-[#d97706] transition-colors tabular-nums shrink-0">
                  {cap.index}
                </span>
              </div>
              <p className="font-body text-[11px] sm:text-[13px] md:text-sm text-black/65 leading-[1.48] sm:leading-[1.7]">
                {cap.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
