"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ConcentricRings } from "@/components/shared/section-primitives";
import { Highlighter } from "@/components/ui/highlighter";

const experiences = [
  {
    id: "freelance-hayate-2026",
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
    id: "deloitte-2025",
    period: "June 2025",
    title: "Technology Job Simulation",
    company: "Deloitte.",
    description: "Completed the Deloitte Software Engineering Virtual Experience.",
  },
  {
    id: "fullstack-2024",
    period: "2024",
    title: "Full-Stack Developer",
    company: "",
    description: "Developed responsive web applications using React, Next.js, TailwindCSS, Socket.io, SQL, Python.",
  },
  {
    id: "mentor-2024-2025",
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
      className="relative border-b border-black/[0.06] grid grid-cols-[100px_1px_1fr] md:grid-cols-[200px_1px_1fr] items-start gap-4 md:gap-8 py-6 md:py-10"
    >
      {/* Period */}
      <span
        className="font-mono uppercase text-black/40 tracking-widest text-[9px] sm:text-[11px] md:text-xs"
      >
        {exp.period}
      </span>

      {/* Hairline Divider */}
      <div className="bg-black/[0.07] self-stretch min-h-[2.5rem]" />

      {/* Content */}
      <div className="flex flex-col">
        <div
          className="flex flex-wrap items-baseline gap-2 mb-2"
        >
          <h3
            className="font-black uppercase tracking-tight text-black leading-none text-base sm:text-lg md:text-xl"
          >
            {exp.title}
          </h3>
          {exp.company && (
            <span
              className="font-mono text-black/40 uppercase tracking-widest text-[9px] sm:text-[11px] md:text-xs"
            >
              {exp.company}
            </span>
          )}
        </div>
        <div
          className="text-black/55 leading-relaxed text-xs sm:text-sm md:text-base"
        >
          {exp.description}
        </div>
      </div>
    </motion.div>
  )
);
ExperienceItem.displayName = "ExperienceItem";

export const Experience = memo(() => (
  <section
    id="experience"
    className="relative w-full bg-white overflow-hidden py-12 md:py-24"
  >
    <ConcentricRings opacity={0.035} />

    <div
      className="relative z-10 w-full px-6 md:px-20"
    >
      {/* Centered heading */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center border-b border-black/[0.07] pb-8 mb-12"
      >
        <h2 className="font-pastamore leading-none text-black text-[5.5rem] sm:text-7xl md:text-[10rem] lg:text-[12rem]">
          Experience<span style={{ color: "#FB9C28" }}>.</span>
        </h2>
      </motion.div>

      {/* Entries */}
      <div>
        {experiences.map((exp, i) => (
          <ExperienceItem key={exp.id} exp={exp} index={i} />
        ))}
      </div>
    </div>
  </section>
));
Experience.displayName = "Experience";
