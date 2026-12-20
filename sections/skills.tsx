"use client";

import React, { useEffect, useRef } from "react";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import { ChapterRail, GsapHeading } from "@/components/shared/gsap-primitives";

const DOMAINS = [
  {
    index: "01",
    title: "Languages",
    items: ["Python", "JavaScript", "Java", "SQL"],
  },
  {
    index: "02",
    title: "Core CS",
    items: ["Data Structures & Algorithms"],
  },
  {
    index: "03",
    title: "AI / ML",
    items: [
      "Machine Learning",
      "NLP",
      "Computer Vision (OpenCV, YOLOv8 fine-tuning, DeepSORT)",
    ],
  },
  {
    index: "04",
    title: "GenAI / LLM",
    items: [
      "LLMs",
      "RAG",
      "LangChain",
      "FAISS",
      "Hugging Face",
      "Prompt Engineering",
    ],
  },
  {
    index: "05",
    title: "Web",
    items: ["Next.js", "React", "Node.js", "FastAPI", "Socket.io", "REST APIs"],
  },
  {
    index: "06",
    title: "DevOps & Tools",
    items: [
      "Git",
      "GitHub Actions (CI/CD)",
      "Docker",
      "Render",
      "Streamlit",
      "Cloudinary",
    ],
  },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll<HTMLElement>(".skill-domain");

      cards.forEach((card, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
          delay: (i % 2) * 0.08,
        });

        tl.fromTo(
          card.querySelector(".skill-rule"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: GSAP_EASE.sweep }
        )
          .fromTo(
            card.querySelector(".skill-head"),
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: GSAP_EASE.editorial },
            "-=0.45"
          )
          .fromTo(
            card.querySelectorAll(".skill-chip"),
            { y: 8, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.38,
              stagger: 0.035,
              ease: GSAP_EASE.settle,
            },
            "-=0.28"
          );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full bg-[#f7f6f3] border-y border-black/[0.08] overflow-x-clip py-20 md:py-28 scroll-mt-12"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <ChapterRail
          index="04"
          label="Technical Stack"
          meta="06 Core Domains"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left heading column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <GsapHeading
              title="Technical"
              italicWord="Stack"
              subtitle="Languages, machine learning frameworks, and deployment tooling used in production."
            />
          </div>

          {/* Right specification matrix */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
              {DOMAINS.map((domain) => (
                <div key={domain.index} className="skill-domain group">
                  <div className="relative h-px w-full bg-black/[0.12] mb-5">
                    <div
                      aria-hidden="true"
                      className="skill-rule absolute inset-0 bg-black/80 origin-left"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#FB9C28] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </div>

                  <div className="skill-head flex items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-editorial text-2xl text-black tracking-[-0.015em]">
                      {domain.title}
                    </h3>
                    <span className="font-code text-xs text-black/40 group-hover:text-[#d97706] transition-colors duration-200 tabular-nums">
                      {domain.index}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-2 gap-y-2">
                    {domain.items.map((item) => (
                      <span
                        key={item}
                        className="skill-chip font-code text-[12px] text-black/75 border border-black/[0.12] bg-white px-2.5 py-1 transition-[border-color,color,transform] duration-200 hover:border-[#FB9C28] hover:text-black hover:-translate-y-px"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
