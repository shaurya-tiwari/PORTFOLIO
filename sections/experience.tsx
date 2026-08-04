"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ConcentricRings } from "@/components/shared/section-primitives";
import { Highlighter } from "@/components/ui/highlighter";

const experiences = [
  {
    period: "May 2026 — Present",
    title: "Freelance Full-Stack Developer",
    company: "hayateyecare.in",
    description: (
      <>
        Designed and built a responsive{" "}
        <Highlighter color="neon" delay={300}>hospital website</Highlighter>{" "}
        end-to-end using Next.js, implementing on-page SEO and Cloudinary-based image delivery.
        Maintain and deploy updates via a GitHub Actions CI/CD pipeline ensuring zero-downtime releases.
      </>
    ),
  },
  {
    period: "June 2025",
    title: "Technology Job Simulation",
    company: "Deloitte.",
    description: "Completed the Deloitte Software Engineering Virtual Experience.",
  },
  {
    period: "2024",
    title: "Full-Stack Developer",
    company: "",
    description: "Developed responsive web applications using React, Next.js, TailwindCSS, Socket.io, SQL, Python.",
  },
  {
    period: "2024 — 2025",
    title: "GitHub Mentor (Academic)",
    company: "Academic Experience",
    description: (
      <>
        Taught and led batch-wide academic projects by mentoring{" "}
        <Highlighter color="neon" delay={300}>40+ peers</Highlighter>{" "}
        in GitHub collaboration, version control, and while managing{" "}
        <Highlighter color="neon" delay={300}>3+ group projects</Highlighter>{" "}
        as Team Lead.
      </>
    ),
  },
];

const ExperienceItem = memo(
  ({ exp, index }: { exp: (typeof experiences)[0]; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="relative"
      style={{
        display: "grid",
        gridTemplateColumns: "clamp(5rem,16vw,12rem) 1px 1fr",
        alignItems: "start",
        gap: "clamp(0.5rem,1.5vw,1.5rem)",
        paddingTop: "clamp(1rem, 2.2vw, 2.2rem)",
        paddingBottom: "clamp(1rem, 2.2vw, 2.2rem)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Period */}
      <span className="font-mono uppercase text-black/35 tracking-widest" style={{ fontSize: "clamp(0.5rem,0.85vw,0.65rem)" }}>
        {exp.period}
      </span>

      {/* Divider */}
      <div className="bg-black/[0.07] self-stretch" />

      {/* Content */}
      <div>
        <div className="flex flex-wrap items-baseline" style={{ gap: "clamp(0.4rem,1vw,0.9rem)", marginBottom: "clamp(0.3rem,0.6vw,0.5rem)" }}>
          <h3 className="font-black uppercase tracking-tight text-black leading-none" style={{ fontSize: "clamp(0.75rem,1.6vw,1.25rem)" }}>
            {exp.title}
          </h3>
          {exp.company && (
            <span className="font-mono text-black/40 uppercase tracking-widest" style={{ fontSize: "clamp(0.5rem,0.8vw,0.6rem)" }}>
              {exp.company}
            </span>
          )}
        </div>
        <p className="text-black/55 leading-relaxed" style={{ fontSize: "clamp(0.58rem,1vw,0.8rem)" }}>
          {exp.description}
        </p>
      </div>
    </motion.div>
  )
);
ExperienceItem.displayName = "ExperienceItem";

export const Experience = memo(() => (
  <section
    id="experience"
    className="relative w-full bg-white overflow-hidden"
    style={{ paddingTop: "clamp(3rem,6vw,6rem)", paddingBottom: "clamp(3rem,6vw,6rem)" }}
  >
    <ConcentricRings opacity={0.035} />

    <div
      className="relative z-10 w-full"
      style={{ paddingLeft: "clamp(1.5rem,5vw,5rem)", paddingRight: "clamp(1.5rem,5vw,5rem)" }}
    >
      {/* Centered heading */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center border-b border-black/[0.07]"
        style={{ paddingBottom: "clamp(1rem, 2.5vw, 2.5rem)", marginBottom: "clamp(1.5rem, 3.5vw, 3.5rem)" }}
      >
        <h2 className="font-pastamore leading-none text-black" style={{ fontSize: "clamp(5rem, 14vw, 12rem)" }}>
          Experience<span style={{ color: "#FB9C28" }}>.</span>
        </h2>
      </motion.div>

      {/* Entries */}
      <div>
        {experiences.map((exp, i) => (
          <ExperienceItem key={i} exp={exp} index={i} />
        ))}
      </div>
    </div>
  </section>
));
Experience.displayName = "Experience";
