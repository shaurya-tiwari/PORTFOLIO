"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/scripts/lib/utils";

export interface SkillPillar {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  theme: "dark" | "light" | "orange" | "grey";
  stat: string;
}

const PILLARS_DATA: SkillPillar[] = [
  {
    id: "gen-ai",
    number: "01",
    title: "GEN AI",
    tagline: "Agents & RAG",
    description: "Retrieval-augmented generation pipelines, vector search engines, agentic workflows, and LLM fine-tuning.",
    theme: "grey",
    stat: "90%",
    techStack: ["RAG", "LangChain", "LangGraph", "Vector DBs", "MCP", "Prompting"]
  },
  {
    id: "machine-learning",
    number: "02",
    title: "MACHINE LEARNING",
    tagline: "Models & CV",
    description: "Computer vision, predictive modeling, feature engineering, and deep learning inference pipelines.",
    theme: "orange",
    stat: "85%",
    techStack: ["PyTorch", "Scikit-Learn", "YOLO", "OpenCV", "Spacy", "Python"]
  },
  {
    id: "full-stack",
    number: "03",
    title: "FULL STACK",
    tagline: "Web & APIs",
    description: "Server-side rendered apps, high-throughput REST APIs, real-time WebSockets and scalable databases.",
    theme: "light",
    stat: "92%",
    techStack: ["React", "Next.js", "TypeScript", "FastAPI", "Node.js", "PostgreSQL"]
  },
  {
    id: "devops-mlops",
    number: "04",
    title: "DEVOPS",
    tagline: "Cloud & CI/CD",
    description: "Containerized microservices, reproducible CI/CD build pipelines, and automated cloud deployments.",
    theme: "dark",
    stat: "82%",
    techStack: ["Docker", "GitHub Actions", "Linux", "Vercel", "Render", "Nginx"]
  }
];

export function SkillsSection() {
  const [activePillarId, setActivePillarId] = useState<string>("gen-ai");

  return (
    <div id="skills" className="w-full bg-white relative overflow-x-hidden py-12 md:py-20">

      {/* ── Vertical SKILLS label ── */}
      <div
        className="absolute top-0 left-0 bottom-0 pointer-events-none select-none z-0"
        style={{ transform: "translateX(-25%)" }}
      >
        <span
          className="font-black text-black uppercase block h-full"
          style={{
            fontSize: "clamp(7rem, 16vw, 15rem)",
            writingMode: "vertical-rl",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          Skills
        </span>
      </div>

      {/* padding = heading_font × 0.70 (visible portion) + 4px gap — always in sync */}
      <div
        className="relative z-10 px-0 pr-6 md:pr-10 lg:pr-16"
        style={{ paddingLeft: "calc(clamp(7rem, 16vw, 15rem) * 0.75 + 4px)" }}
      >
        <div className="flex flex-row gap-2 md:gap-3 h-[380px] sm:h-[440px] md:h-[560px] w-full">
        {PILLARS_DATA.map((pillar) => {
          const isActive = activePillarId === pillar.id;

          const themeStyle = {
            dark: "bg-[#111111] text-white border-zinc-800",
            light: "bg-white text-black border-zinc-200 shadow-sm",
            orange: "bg-[#FB9C28] text-black border-[#FB9C28]",
            grey: "bg-zinc-100 text-zinc-900 border-zinc-200 shadow-sm",
          }[pillar.theme];

          const numberStyle = {
            dark: "bg-zinc-800/80 text-[#FB9C28] border-zinc-700",
            light: "bg-zinc-100 text-zinc-700 border-zinc-200",
            orange: "bg-black/15 text-black border-black/10",
            grey: "bg-zinc-200 text-zinc-700 border-zinc-300",
          }[pillar.theme];

          const taglineColor = {
            dark: "text-[#FB9C28]",
            light: "text-zinc-400",
            orange: "text-black/60",
            grey: "text-zinc-500",
          }[pillar.theme];

          const descColor = {
            dark: "text-zinc-400",
            light: "text-zinc-500",
            orange: "text-black/70",
            grey: "text-zinc-600",
          }[pillar.theme];

          const tagStyle = {
            dark: "bg-white/5 text-zinc-300 border-white/10",
            light: "bg-zinc-50 text-zinc-600 border-zinc-200",
            orange: "bg-black/10 text-black/80 border-black/10",
            grey: "bg-zinc-200 text-zinc-700 border-zinc-300",
          }[pillar.theme];

          const dividerColor = {
            dark: "border-white/10",
            light: "border-zinc-100",
            orange: "border-black/10",
            grey: "border-zinc-200",
          }[pillar.theme];

          const arrowColor = {
            dark: "text-[#FB9C28]",
            light: "text-zinc-400",
            orange: "text-black/50",
            grey: "text-zinc-400",
          }[pillar.theme];

          return (
            <div
              key={pillar.id}
              onClick={() => setActivePillarId(pillar.id)}
              onMouseEnter={() => setActivePillarId(pillar.id)}
              className={cn(
                "relative rounded-2xl md:rounded-3xl cursor-pointer border flex flex-col overflow-hidden min-w-0",
                themeStyle
              )}
              style={{
                flex: isActive ? "4 4 0%" : "0.7 0.7 0%",
                transition: "flex 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                willChange: "flex",
                padding: isActive ? "clamp(14px, 2.5vw, 28px)" : "clamp(10px, 1.5vw, 20px)",
                transform: "translateZ(0)",
                contain: "layout style",
              }}
            >
              {/* ── Number badge (always visible) ── */}
              <div className="mb-2 flex-shrink-0">
                <span className={cn(
                  "font-mono text-[8px] md:text-[10px] font-bold tracking-widest px-1.5 py-0.5 md:px-2 md:py-1 rounded-full border",
                  numberStyle
                )}>
                  {pillar.number}
                </span>
              </div>

              {/* ── Content area: collapsed title OR expanded details ── */}
              <div className="flex-1 relative min-h-0">

                {/* Collapsed: vertical rotated title */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    opacity: isActive ? 0 : 1,
                    transition: "opacity 0.22s ease",
                    pointerEvents: isActive ? "none" : "auto",
                    willChange: "opacity",
                    transform: "translateZ(0)",
                  }}
                >
                  <span
                    className={cn(
                      "font-black text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.15em] whitespace-nowrap select-none",
                      pillar.theme === "dark" ? "text-zinc-400" :
                      pillar.theme === "orange" ? "text-black/60" :
                      "text-zinc-500"
                    )}
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {pillar.title}
                  </span>
                </div>

                {/* Expanded: title → tagline → description → tags (in order, no bottom push) */}
                <div
                  className="absolute inset-0 flex flex-col overflow-hidden"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.3s ease 0.15s",
                    pointerEvents: isActive ? "auto" : "none",
                    willChange: "opacity",
                    transform: "translateZ(0)",
                  }}
                >
                  {/* Title */}
                  <div className="flex items-start justify-between gap-1 mb-1 flex-shrink-0">
                    <h3 className="font-black leading-tight text-sm sm:text-xl md:text-2xl lg:text-3xl break-words">
                      {pillar.title}
                    </h3>
                    <ArrowUpRight className={cn("w-3.5 h-3.5 md:w-5 md:h-5 flex-shrink-0 mt-0.5", arrowColor)} />
                  </div>

                  {/* Tagline */}
                  <p className={cn(
                    "font-mono text-[8px] md:text-[10px] uppercase tracking-widest font-semibold mb-2 leading-snug flex-shrink-0",
                    taglineColor
                  )}>
                    {pillar.tagline}
                  </p>

                  {/* Description */}
                  <p className={cn(
                    "text-[9px] sm:text-[10px] md:text-xs leading-relaxed mb-3 line-clamp-2 md:line-clamp-none flex-shrink-0",
                    descColor
                  )}>
                    {pillar.description}
                  </p>

                  {/* ── Tech tags — right below description ──
                      To add/remove skills: edit the techStack[] array in PILLARS_DATA above */}
                  <div className="flex flex-wrap gap-1">
                    {pillar.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={cn(
                          "text-[7px] sm:text-[8px] md:text-[9px] font-mono font-medium px-1.5 py-0.5 rounded-md border whitespace-nowrap",
                          tagStyle
                        )}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}
