"use client";

import React from "react";
import { motion } from "framer-motion";
import { ConcentricRings } from "@/components/shared/section-primitives";

const DOMAINS = [
  { index: "01", title: "Gen AI & Agents", skills: ["LangGraph", "LangChain", "RAG Pipelines", "Vector DBs", "MCP Protocol", "LLM Fine-Tuning", "Prompt Engineering"] },
  { index: "02", title: "AI / ML & Vision", skills: ["PyTorch", "YOLOv8", "OpenCV", "Scikit-Learn", "NLP / Spacy", "NumPy", "Pandas"] },
  { index: "03", title: "Frontend", skills: ["Next.js 15", "React.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { index: "04", title: "Backend & APIs", skills: ["FastAPI", "Node.js", "PostgreSQL", "MongoDB", "Redis", "Socket.io", "REST / JWT"] },
  { index: "05", title: "DevOps & Cloud", skills: ["Docker", "GitHub Actions", "Linux / Bash", "Vercel", "Nginx", "CI/CD"] },
  { index: "06", title: "Core CS", skills: ["DSA", "System Design", "Python", "Java", "SQL", "Git & GitHub"] },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-full bg-white overflow-hidden py-12 md:py-24"
    >
      <ConcentricRings opacity={0.035} />

      <div
        className="relative z-10 w-full px-6 md:px-20"
      >
        {/* ── Centered heading ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center border-b border-black/[0.07] pb-8 mb-12"
        >
          <h2
            className="font-pastamore leading-none text-black text-[5.5rem] sm:text-7xl md:text-[10rem] lg:text-[12rem]"
          >
            Skills<span style={{ color: "#FB9C28" }}>.</span>
          </h2>
        </motion.div>

        {/* ── Domain rows ── */}
        <div className="divide-y divide-black/[0.06]">
          {DOMAINS.map((d, i) => (
            <motion.div
              key={d.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="grid grid-cols-[100px_1px_1fr] md:grid-cols-[200px_1px_1fr] items-start gap-4 md:gap-8 py-6 md:py-10"
            >
              {/* Index + Title */}
              <div className="flex items-baseline gap-2">
                <span
                  className="font-mono text-black/30 tracking-[0.2em] text-[10px] sm:text-xs"
                >
                  {d.index}
                </span>
                <h3
                  className="font-black uppercase tracking-tight text-black leading-none text-base sm:text-lg md:text-xl"
                >
                  {d.title}
                </h3>
              </div>

              {/* Hairline Divider */}
              <div className="bg-black/[0.07] self-stretch" />

              {/* Skills */}
              <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
                {d.skills.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-black/60 transition-colors hover:text-black text-xs sm:text-sm md:text-base"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
