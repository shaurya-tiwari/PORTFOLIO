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
      className="relative w-full bg-white border-t border-black/[0.08] overflow-x-clip py-14 md:py-20 scroll-mt-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <GsapHeading title="Tech Stack & Skills" className="mb-8 md:mb-10" />

        <div className="cap-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7 sm:gap-y-9">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="cap-row group pt-4 border-t border-black/[0.14] hover:border-[#FB9C28] transition-colors duration-200"
            >
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <h3 className="font-editorial text-xl sm:text-2xl text-black tracking-[-0.015em]">
                  {cap.title}
                </h3>
                <span className="font-code text-xs text-black/40 group-hover:text-[#d97706] transition-colors tabular-nums">
                  {cap.index}
                </span>
              </div>
              <p className="font-body text-[13px] sm:text-sm text-black/65 leading-[1.7]">
                {cap.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
