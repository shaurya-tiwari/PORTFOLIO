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
      className="relative w-full bg-white overflow-hidden"
      style={{ paddingTop: "clamp(3rem,6vw,6rem)", paddingBottom: "clamp(3rem,6vw,6rem)" }}
    >
      <ConcentricRings opacity={0.04} />

      <div
        className="relative z-10 w-full"
        style={{
          paddingLeft: "clamp(1.5rem,5vw,5rem)",
          paddingRight: "clamp(1.5rem,5vw,5rem)",
        }}
      >
        {/* ── Centered heading ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center border-b border-black/[0.07]"
          style={{ paddingBottom: "clamp(1rem, 2.5vw, 2.5rem)", marginBottom: "clamp(1.5rem, 3.5vw, 3.5rem)" }}
        >
          <h2
            className="font-pastamore leading-none text-black"
            style={{ fontSize: "clamp(5rem, 14vw, 12rem)" }}
          >
            Skills<span style={{ color: "#FB9C28" }}>.</span>
          </h2>
        </motion.div>

        {/* ── Domain rows ── */}
        <div className="divide-y divide-black/[0.06]">
          {DOMAINS.map((d, i) => (
            <motion.div
              key={d.index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.055 }}
              style={{
                display: "grid",
                gridTemplateColumns: "clamp(6.2rem, 24vw, 14rem) 1px 1fr",
                alignItems: "center",
                gap: "clamp(0.5rem, 1.8vw, 1.5rem)",
                paddingTop: "clamp(0.7rem, 1.6vw, 1.4rem)",
                paddingBottom: "clamp(0.7rem, 1.6vw, 1.4rem)",
              }}
            >
              {/* Index + Title */}
              <div className="flex items-baseline" style={{ gap: "clamp(0.3rem, 0.8vw, 0.7rem)" }}>
                <span
                  className="font-mono text-black/30 tracking-widest flex-shrink-0"
                  style={{ fontSize: "clamp(0.5rem, 0.85vw, 0.65rem)" }}
                >
                  {d.index}
                </span>
                <h3
                  className="font-black uppercase tracking-tight text-black leading-none"
                  style={{ fontSize: "clamp(0.62rem, 1.25vw, 1rem)" }}
                >
                  {d.title}
                </h3>
              </div>

              {/* Hairline Divider */}
              <div className="bg-black/[0.08] self-stretch min-h-[1.2rem]" />

              {/* Skills (Clean, plain minimalist mono text - identical on PC & Mobile) */}
              <div className="flex flex-wrap" style={{ gap: "clamp(0.2rem, 0.6vw, 0.5rem) clamp(0.4rem, 1.2vw, 1.2rem)" }}>
                {d.skills.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-black/60 transition-colors hover:text-black"
                    style={{ fontSize: "clamp(0.5rem, 0.85vw, 0.68rem)" }}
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
