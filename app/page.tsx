"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectsShowcase, type ShowcaseProject } from "@/components/ProjectsShowcase";
import { SkillsSection } from "@/sections/skills";
import { Hero } from "@/sections/hero";
import { Navbar } from "@/sections/navbar";
import { Cursor } from "@/components/shared/cursor";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Highlighter } from "@/components/ui/highlighter";
import { SideTabs } from "@/components/shared/side-tabs";
import {
  ChapterRail,
  GsapHeading,
} from "@/components/shared/gsap-primitives";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

const Experience = dynamic(
  () => import("@/sections/experience").then((mod) => mod.Experience),
  { ssr: true }
);
const ContactForm = dynamic(
  () => import("@/sections/contact-form").then((mod) => mod.ContactForm),
  { ssr: true }
);

const PROJECTS: ShowcaseProject[] = [
  {
    title: "DetectiveAI — Real-Time Intelligent Surveillance System",
    description:
      "Built a real-time computer vision pipeline using YOLOv8, DeepSORT, and OpenCV to detect firearms, sharp objects, crowd surges, and unattended baggage, paired with a Python temporal rules engine and a Streamlit dashboard powered by fine-tuned Hugging Face models.",
    tags: ["Python", "YOLOv8", "DeepSORT", "OpenCV", "Streamlit", "Hugging Face"],
    image: "/detective-ai-ss.png",
    demoUrl: "https://github.com/shaurya-tiwari/DetectiveAI-camera",
    repoUrl: "https://github.com/shaurya-tiwari/DetectiveAI-camera",
    presentationUrl:
      "https://notebook.google.com/notebook/65c1456f-7f1d-4b82-a7c2-515cd2d4f277/artifact/b2c1c3d7-7504-42f2-8506-0999f7576980?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_",
  },
  {
    title: "Stickman Online Multiplayer Race Game",
    description:
      "Built a real-time multiplayer browser game supporting 500+ concurrent users at sub-100ms latency using React, Node.js, and Socket.io. Deployed with Docker and Render through a GitHub Actions CI/CD pipeline.",
    tags: ["React", "Node.js", "Socket.io", "Docker", "GitHub Actions", "Render"],
    image: "/project1.webp",
    demoUrl: "https://online-multiplayer-game-socket-io.onrender.com/",
    repoUrl: "https://github.com/shaurya-tiwari/ONLINE-MULTIPLAYER-GAME-socket.io-",
  },
  {
    title: "AI Resume ATS Optimiser — RAG-Based Resume Personalisation",
    description:
      "Built a RAG pipeline using FAISS, Hugging Face embeddings, and LangChain for semantic resume-to-job-description matching, plus a custom python-docx engine that edits text in place while preserving document formatting.",
    tags: ["Python", "RAG", "FAISS", "LangChain", "Hugging Face", "python-docx"],
    image: "/pr1.webp",
    demoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
    repoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
  },
  {
    title: "RideShield — AI-Powered Parametric Income Protection",
    description:
      "AI-powered parametric insurance platform protecting gig delivery workers' income in real time. Monitors disruption signals, runs fraud/anomaly detection, and auto-generates zero-touch claims with instant payouts.",
    tags: ["Python", "FastAPI", "React.js", "PostgreSQL", "Machine Learning", "Docker"],
    image: "/ridesheild.webp",
    demoUrl: "https://ride-shield-hazel.vercel.app/",
    repoUrl:
      "https://github.com/shaurya-tiwari/RideShield-AI-Powered-Parametric-Income-Protection",
  },
  {
    title: "YouTube Analytics",
    description:
      "Fetches and displays YouTube videos based on user searches with deep YouTube API data integration.",
    tags: ["React.js", "Tailwind CSS", "YouTube API"],
    image: "/tube.webp",
    demoUrl: "https://you-tube-api-rose.vercel.app/",
    repoUrl: "https://github.com/shaurya-tiwari/YouTube-API",
  },
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science (AI/ML)",
    school: "GL Bajaj Institute of Technology and Management",
    period: "2025 – 2028",
    detail: "Expected graduation: 2028",
  },
  {
    degree: "Diploma in Computer Science and Engineering",
    school: "Accurate Institute of Management",
    period: "2022 – 2025",
    detail: "CGPA: 8.0",
  },
];

export default function Portfolio() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const root = pageRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // ── About section layer-by-layer reveal ─────────────────────────────
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 82%",
          once: true,
        },
      });

      aboutTl
        .fromTo(
          ".about-headline",
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.78, ease: GSAP_EASE.editorial }
        )
        .fromTo(
          ".about-fact",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: GSAP_EASE.settle,
          },
          "-=0.4"
        )
        .fromTo(
          ".about-copy",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.08,
            ease: GSAP_EASE.editorial,
          },
          "-=0.5"
        );

      // ── Education cards reveal ──────────────────────────────────────────
      gsap.fromTo(
        ".edu-item",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: ".edu-grid",
            start: "top 88%",
            once: true,
          },
        }
      );

      // ── Contact links stagger ───────────────────────────────────────────
      gsap.fromTo(
        ".contact-row",
        { x: -12, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.07,
          ease: GSAP_EASE.settle,
          scrollTrigger: {
            trigger: ".contact-list",
            start: "top 88%",
            once: true,
          },
        }
      );

      // ── Footer editorial wordmark reveal ────────────────────────────────
      gsap.fromTo(
        ".footer-wordmark",
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: ".footer-root",
            start: "top 92%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="bg-white text-[#121212] font-body"
      style={{ overflowX: "clip", position: "relative" }}
    >
      <Cursor />
      <ScrollProgress />
      <SideTabs />
      <Navbar />

      {/* ── Hero — Design Preserved, Enhanced with GSAP Load + Scroll ─── */}
      <Hero />

      {/* ── About — Editorial Monograph Opening ───────────────────────── */}
      <section
        id="about"
        className="relative bg-white border-t border-black/[0.08] overflow-x-clip py-20 md:py-28 scroll-mt-12"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <ChapterRail
            index="01"
            label="Profile"
            meta="Noida, UP · GMT +5:30"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left — Editorial Headline & Hairline Facts */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden pb-1">
                <h2 className="about-headline font-editorial font-normal tracking-[-0.03em] leading-[1.06] text-black text-[2.4rem] sm:text-5xl md:text-[3.3rem]">
                  Shaurya Tiwari,{" "}
                  <span className="italic text-[#d97706]">
                    building AI systems &amp; production web software.
                  </span>
                </h2>
              </div>

              <dl className="mt-10 divide-y divide-black/[0.08] border-y border-black/[0.08]">
                <div className="about-fact py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="font-code text-xs text-black/45">Location</dt>
                  <dd className="font-body text-sm text-black/85 text-right">
                    Noida, UP · GMT +5:30
                  </dd>
                </div>
                <div className="about-fact py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="font-code text-xs text-black/45">Phone</dt>
                  <dd>
                    <a
                      href="tel:+917065649910"
                      className="font-code text-xs sm:text-sm text-black/85 hover:text-[#d97706] transition-colors focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
                    >
                      +91 7065649910
                    </a>
                  </dd>
                </div>
                <div className="about-fact py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="font-code text-xs text-black/45">Email</dt>
                  <dd className="min-w-0">
                    <a
                      href="mailto:shauryatiwari120@gmail.com"
                      className="font-body text-sm text-black/85 hover:text-[#d97706] transition-colors break-all focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
                    >
                      shauryatiwari120@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="about-fact py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="font-code text-xs text-black/45">Availability</dt>
                  <dd className="inline-flex items-center gap-2 font-body text-sm font-medium text-black">
                    <span aria-hidden="true" className="w-2 h-2 bg-[#FB9C28]" />
                    <span>Open to AI/ML &amp; Full-Stack roles</span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right — Resume Summary & Academic Record */}
            <div className="lg:col-span-7">
              <p className="about-copy font-code text-xs text-black/45 mb-4">
                Summary
              </p>
              <p className="about-copy font-body text-base sm:text-lg md:text-[19px] text-black/85 leading-[1.72] max-w-[62ch] mb-5">
                B.Tech Computer Science (AI/ML) student and Freelance Full-Stack Developer building toward an{" "}
                <Highlighter color="neon" delay={100} layer={0}>
                  end-to-end AI/ML
                </Highlighter>{" "}
                and{" "}
                <Highlighter color="orange" delay={100} layer={1}>
                  Generative AI
                </Highlighter>{" "}
                engineering career.
              </p>
              <p className="about-copy font-body text-base sm:text-lg md:text-[19px] text-black/65 leading-[1.72] max-w-[62ch] mb-8">
                Built and deployed web applications with CI/CD (GitHub Actions, Docker) and shipped computer vision and LLM-based projects. Beyond engineering, I draw portraits and publish essays.
              </p>

              <div className="about-copy flex flex-wrap items-center gap-6 pb-10 border-b border-black/[0.1]">
                {[
                  { label: "GitHub", href: "https://github.com/shaurya-tiwari", external: true },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/shauryatiwari120/", external: true },
                  { label: "Artworks", href: "/artworks", external: false },
                  { label: "Articles", href: "/articles", external: false },
                ].map(({ label, href, external }) => (
                  <Link
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-black border-b border-black/25 pb-0.5 hover:border-[#FB9C28] hover:text-[#d97706] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    />
                  </Link>
                ))}
              </div>

              {/* Education */}
              <div className="pt-8">
                <p className="font-code text-xs text-black/45 mb-5">Education</p>
                <div className="edu-grid grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="edu-item group pt-4 border-t border-black/[0.14] hover:border-[#FB9C28] transition-colors duration-200"
                    >
                      <span className="font-code text-xs text-[#d97706] block mb-2 tabular-nums">
                        {edu.period}
                      </span>
                      <h3 className="font-editorial text-xl tracking-[-0.01em] text-black leading-snug mb-1.5">
                        {edu.degree}
                      </h3>
                      <p className="font-body text-sm text-black/65 mb-1">
                        {edu.school}
                      </p>
                      <p className="font-code text-xs text-black/45">
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Selected Work — Interactive Split Studio Stage ────────────── */}
      <section
        id="projects"
        className="relative bg-[#f7f6f3] border-y border-black/[0.08] overflow-x-clip py-20 md:py-28 scroll-mt-12"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <ChapterRail
            index="02"
            label="Selected Work"
            meta="05 Featured Builds"
          />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <GsapHeading
              title="Selected"
              italicWord="Work"
              subtitle="Computer vision pipelines, real-time multiplayer systems, and RAG-based tools."
            />
            <span className="font-code text-xs text-black/45">
              Select a project to inspect
            </span>
          </div>

          <ProjectsShowcase projects={PROJECTS} defaultIndex={0} />
        </div>
      </section>

      {/* ── Experience & Certifications ───────────────────────────────── */}
      <Experience />

      {/* ── Technical Specification Sheet ─────────────────────────────── */}
      <SkillsSection />

      {/* ── Contact — Architectural Split ─────────────────────────────── */}
      <section
        id="contact"
        className="relative bg-white overflow-x-clip py-20 md:py-28 scroll-mt-12"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <ChapterRail
            index="05"
            label="Contact"
            meta="Available for 2026–2027"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <GsapHeading
                title="Let’s"
                italicWord="connect"
                className="mb-6"
              />

              <p className="font-body text-black/65 leading-relaxed text-base md:text-lg mb-8 max-w-md">
                Open to AI/ML engineering internships, full-stack roles, and technical collaborations.{" "}
                <Highlighter color="sky" delay={140} layer={0}>
                  Reach out directly
                </Highlighter>
                .
              </p>

              <div className="contact-list divide-y divide-black/[0.08] border-y border-black/[0.08]">
                {[
                  {
                    label: "Email",
                    href: "mailto:shauryatiwari120@gmail.com",
                    text: "shauryatiwari120@gmail.com",
                    external: false,
                  },
                  {
                    label: "Phone",
                    href: "tel:+917065649910",
                    text: "+91 7065649910",
                    external: false,
                  },
                  {
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/shauryatiwari120/",
                    text: "linkedin.com/in/shauryatiwari120",
                    external: true,
                  },
                  {
                    label: "GitHub",
                    href: "https://github.com/shaurya-tiwari",
                    text: "github.com/shaurya-tiwari",
                    external: true,
                  },
                ].map(({ label, href, text, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="contact-row group flex items-center justify-between gap-4 py-4 text-black hover:text-[#d97706] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-2"
                  >
                    <div className="min-w-0">
                      <span className="block font-code text-[11px] text-black/45 mb-0.5">
                        {label}
                      </span>
                      <span className="block font-body text-sm sm:text-base font-medium truncate">
                        {text}
                      </span>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0 text-black/35 group-hover:text-[#FB9C28] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 motion-reduce:transform-none"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="footer-root bg-[#111111] text-white border-t border-white/[0.1] py-14 md:py-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/[0.1]">
            <div>
              <div className="overflow-hidden">
                <p className="footer-wordmark font-editorial text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] text-white leading-none">
                  Shaurya <span className="italic text-[#FB9C28]">Tiwari</span>
                </p>
              </div>
              <p className="mt-3 font-code text-xs text-white/50">
                AI/ML &amp; Full-Stack Engineer · Noida, IN
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6"
            >
              {[
                { label: "About", href: "#about" },
                { label: "Work", href: "#projects" },
                { label: "Experience", href: "#experience" },
                { label: "Stack", href: "#skills" },
                { label: "Artworks", href: "/artworks" },
                { label: "Articles", href: "/articles" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="font-body text-xs sm:text-sm text-white/65 hover:text-[#FB9C28] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-code text-xs text-white/45">
              © {new Date().getFullYear()} Shaurya Tiwari
            </p>
            <div className="flex flex-wrap items-center gap-6">
              {[
                { label: "GitHub", href: "https://github.com/shaurya-tiwari" },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/shauryatiwari120/" },
                { label: "Twitter", href: "https://x.com/Shauryatiwari77" },
                { label: "Instagram", href: "https://www.instagram.com/thisisshaurya_" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-code text-xs text-white/55 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
