"use client";

import dynamic from "next/dynamic"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Github, Linkedin } from "lucide-react"
import { useState } from "react"

import { SkillsSection } from "@/sections/skills"
import { Hero } from "@/sections/hero"
import { Navbar } from "@/sections/navbar"
import { Cursor } from "@/components/shared/cursor"
import { ScrollProgress } from "@/components/shared/scroll-progress"
import { Highlighter } from "@/components/ui/highlighter"
import { SideTabs } from "@/components/shared/side-tabs"

const Experience = dynamic(() => import("@/sections/experience").then(mod => mod.Experience), { ssr: true })
const ContactForm = dynamic(() => import("@/sections/contact-form").then(mod => mod.ContactForm), { ssr: true })

const PROJECTS = [
  {
    title: "RideShield — AI-Powered Parametric Income Protection",
    description: "AI-powered parametric insurance platform protecting gig delivery workers' income in real time. Monitors disruption signals, runs fraud/anomaly detection, and auto-generates zero-touch claims with instant payouts.",
    tags: ["Python", "FastAPI", "React.js", "PostgreSQL", "Machine Learning", "Docker"],
    image: "/ridesheild.webp",
    demoUrl: "https://ride-shield-hazel.vercel.app/",
    repoUrl: "https://github.com/shaurya-tiwari/RideShield-AI-Powered-Parametric-Income-Protection",
  },
  {
    title: "AI Resume Analyzer",
    description: "Job Description Based Resume Evaluation. Analyzes resumes against job descriptions to evaluate skill match and technical relevance.",
    tags: ["Python", "Spacy", "Perplexity API", "Streamlit", "PDFplumber"],
    image: "/pr1.webp",
    demoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
    repoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
  },
  {
    title: "Gen AI Image App",
    description: "Offline Image Captioning lightweight app that generates AI descriptions of images locally.",
    tags: ["FastAPI", "Hugging Face", "Python"],
    image: "/img1.webp",
    demoUrl: "https://github.com/shaurya-tiwari/genai-image-app",
    repoUrl: "https://github.com/shaurya-tiwari/genai-image-app",
  },
  {
    title: "Stickman Race",
    description: "A real-time 2D online multiplayer game built with Socket.io and React.",
    tags: ["React.js", "Socket.io", "Node.js"],
    image: "/project1.webp",
    demoUrl: "https://online-multiplayer-game-socket-io.onrender.com/",
    repoUrl: "https://github.com/shaurya-tiwari/ONLINE-MULTIPLAYER-GAME-socket.io-",
  },
  {
    title: "YouTube Analytics",
    description: "Fetches and displays YouTube videos based on user searches with deep YouTube API data integration.",
    tags: ["React.js", "Tailwind CSS", "YouTube API"],
    image: "/tube.webp",
    demoUrl: "https://you-tube-api-rose.vercel.app/",
    repoUrl: "https://github.com/shaurya-tiwari/YouTube-API",
  },
]

// ── Project Row — hover reveals project image ────────────────────────────────
type Project = { title: string; description: string; tags: string[]; image: string; demoUrl: string; repoUrl: string; }

function ProjectRow({ project: p, index: i }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: i * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0]
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        setMousePos({ x: touch.clientX - rect.left, y: touch.clientY - rect.top })
        setHovered(true)
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0]
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        setMousePos({ x: touch.clientX - rect.left, y: touch.clientY - rect.top })
      }}
      onTouchEnd={() => {
        setTimeout(() => setHovered(false), 1200)
      }}
      className="relative cursor-default border-b border-white/[0.06] transition-colors duration-200"
    >
      {/* Floating hover image (works on both PC and mobile touch/hover) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="pointer-events-none absolute z-50 rounded-lg overflow-hidden"
            style={{
              width: "clamp(170px, 24vw, 280px)",
              aspectRatio: "16/9",
              left: Math.max(10, mousePos.x + 16),
              top: mousePos.y - 60,
              boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <Image src={p.image} alt={p.title} fill className="object-cover" sizes="280px" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single Unified 5-Column Editorial Grid (PC & Mobile) */}
      <div
        className="grid items-center"
        style={{
          gridTemplateColumns: "clamp(1.2rem, 2.2vw, 2.5rem) clamp(5rem, 18vw, 14rem) clamp(0.6rem, 1.8vw, 2rem) 1fr clamp(4.2rem, 9vw, 6.8rem)",
          gap: "clamp(0.35rem, 1.2vw, 1.5rem)",
          paddingTop: "clamp(0.65rem, 1.5vw, 1.5rem)",
          paddingBottom: "clamp(0.65rem, 1.5vw, 1.5rem)",
        }}
      >
        {/* Index */}
        <span
          className="font-mono tracking-widest transition-colors duration-200"
          style={{
            fontSize: "clamp(0.48rem, 0.85vw, 0.65rem)",
            color: hovered ? "#FB9C28" : "rgba(255,255,255,0.3)",
          }}
        >
          0{i + 1}
        </span>

        {/* Title */}
        <h3
          className="font-black uppercase tracking-tight leading-tight transition-colors duration-200 truncate"
          style={{
            fontSize: "clamp(0.58rem, 1.15vw, 0.95rem)",
            color: hovered ? "#ffffff" : "rgba(255,255,255,0.85)",
          }}
        >
          {p.title}
        </h3>

        {/* Hairline */}
        <div
          className="h-px w-full transition-colors duration-300"
          style={{
            background: hovered ? "rgba(251,156,40,0.4)" : "rgba(255,255,255,0.1)",
          }}
        />

        {/* Description */}
        <p
          className="leading-relaxed line-clamp-2 transition-colors duration-200"
          style={{
            fontSize: "clamp(0.46rem, 0.85vw, 0.68rem)",
            color: hovered ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)",
          }}
        >
          {p.description}
        </p>

        {/* Links */}
        <div className="flex justify-end items-center" style={{ gap: "clamp(0.35rem, 0.8vw, 0.75rem)" }}>
          <Link
            href={p.repoUrl}
            target="_blank"
            onClick={(e) => e.stopPropagation()}
            className="font-mono uppercase tracking-widest transition-colors hover:text-white"
            style={{
              fontSize: "clamp(0.42rem, 0.75vw, 0.6rem)",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            GitHub
          </Link>
          <Link
            href={p.demoUrl}
            target="_blank"
            onClick={(e) => e.stopPropagation()}
            className="font-mono uppercase tracking-widest transition-colors hover:text-white flex-shrink-0"
            style={{
              fontSize: "clamp(0.42rem, 0.75vw, 0.6rem)",
              color: "#FB9C28",
            }}
          >
            Live ↗
          </Link>
        </div>
      </div>
    </motion.div>
  )
}


export default function Portfolio() {
  return (
    <div className="bg-white text-black" style={{ overflowX: "clip", position: "relative" }}>
      <Cursor />
      <ScrollProgress />
      <SideTabs />
      <Navbar />

      {/* ── Hero — DO NOT MODIFY ───────────────────────────────────────── */}
      <Hero />

      {/* ── About ─────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="relative bg-white overflow-hidden"
        style={{ paddingTop: "clamp(2.5rem,5vw,5rem)", paddingBottom: "clamp(2.5rem,5vw,5rem)" }}
      >
        {/* Concentric rings */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {[140, 280, 420, 560, 700, 840].map((r) => (
            <circle key={r} cx="50%" cy="50%" r={r} fill="none" stroke="black" strokeWidth="0.5" style={{ opacity: 0.035 }} />
          ))}
        </svg>

        {/* ── Social Links — Top Right ── */}
        <div className="absolute top-4 md:top-8 right-4 md:right-8 z-50 flex flex-row gap-3 md:gap-4">
          <Link 
            href="https://www.linkedin.com/in/shauryatiwari120/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2.5 md:p-3 bg-white/80 backdrop-blur rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.08)] md:shadow-[0_4px_20px_rgba(0,0,0,0.08)] text-black hover:text-[#f78a06] hover:-translate-y-1 transition-all duration-300 group"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
          </Link>
          <Link 
            href="https://github.com/shaurya-tiwari" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2.5 md:p-3 bg-white/80 backdrop-blur rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.08)] md:shadow-[0_4px_20px_rgba(0,0,0,0.08)] text-black hover:text-[#f78a06] hover:-translate-y-1 transition-all duration-300 group"
            aria-label="GitHub Profile"
          >
            <Github className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
          </Link>
        </div>

        <div
          className="relative z-10 w-full"
          style={{ paddingLeft: "clamp(1.5rem,5vw,5rem)", paddingRight: "clamp(1.5rem,5vw,5rem)" }}
        >
          {/* Centered display heading */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center"
            style={{ marginBottom: "clamp(1.8rem, 4vw, 4rem)" }}
          >
            <h2 className="font-pastamore leading-tight flex flex-wrap items-baseline justify-center" style={{ letterSpacing: "-0.01em", columnGap: "clamp(0.6rem, 1.8vw, 1.8rem)" }}>
              <span
                className="text-black"
                style={{ fontSize: "clamp(6.5rem, 12.5vw, 12.5rem)" }}
              >
                hello,
              </span>
              <span
                style={{ fontSize: "clamp(4.5rem, 9vw, 9rem)", color: "#FB9C28" }}
              >
                this is shaurya.
              </span>
            </h2>
          </motion.div>

          {/* Hairline */}
          <div className="w-full h-px bg-black/[0.07]" style={{ marginBottom: "clamp(1.2rem,3vw,3rem)" }} />

          {/* 4-column meta bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
              gap: "clamp(1rem,2.5vw,2.5rem)",
              marginBottom: "clamp(1.2rem,3vw,3rem)",
              paddingBottom: "clamp(1rem,2.2vw,2.2rem)",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            {[
              { label: "Location", value: "Noida, Uttar Pradesh", sub: "GMT +5:30", accent: false },
              { label: "Email", value: "shauryatiwari120@gmail.com", sub: null, accent: false },
              { label: "Status", value: "Open to Internship", sub: "& Part-time roles", accent: true },
              { label: "Role", value: "Software Engineer", sub: "AI / ML · Full-Stack", accent: false },
            ].map(({ label, value, sub, accent }) => (
              <div key={label}>
                <p className="font-mono uppercase text-black/30 tracking-[0.3em]" style={{ fontSize: "clamp(0.42rem,0.75vw,0.58rem)", marginBottom: "0.25rem" }}>{label}</p>
                <p style={{ fontSize: "clamp(0.58rem,1vw,0.8rem)", color: accent ? "#FB9C28" : undefined }} className={accent ? "font-medium" : "text-black/70"}>{value}</p>
                {sub && <p className="text-black/40" style={{ fontSize: "clamp(0.5rem,0.85vw,0.65rem)" }}>{sub}</p>}
              </div>
            ))}
          </motion.div>

          {/* Bio + Interests */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.18 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "clamp(1.5rem,4vw,4rem)",
              alignItems: "start",
            }}
          >
            <div>
              <p className="font-mono uppercase text-black/30 tracking-[0.3em]" style={{ fontSize: "clamp(0.42rem,0.75vw,0.58rem)", marginBottom: "0.6rem" }}>Biography</p>
              {[
                "I operate across the entire technology stack, balancing heavy data computation with pixel-perfect frontend design. I specialize in building complex AI systems — from model training, LLM fine-tuning, and Deep Learning to deploying intelligent RAG architectures using modern MLOps.",
                "I pair this AI expertise with robust full-stack engineering using Next.js, Node.js, and DevOps workflows to build scalable, zero-downtime applications. Engineering, for me, is as much an art as a science.",
                "When I&apos;m not writing code or deploying containers, my creativity flows onto the canvas as a Greek mythological sketch artist. I believe true innovation lives at the intersection of structured logic and unbounded creativity.",
              ].map((p, i) => (
                <p key={i} className="text-black/60 leading-relaxed" style={{ fontSize: "clamp(0.6rem,1vw,0.82rem)", marginBottom: i < 2 ? "0.7rem" : 0 }}>{p}</p>
              ))}
            </div>
            <div>
              <p className="font-mono uppercase text-black/30 tracking-[0.3em]" style={{ fontSize: "clamp(0.42rem,0.75vw,0.58rem)", marginBottom: "0.6rem" }}>Interests</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(0.3rem,0.7vw,0.6rem)" }}>
                {["Generative AI", "MLOps", "System Design", "Open Source", "Greek Mythology", "Sketch Art", "DSA"].map((t) => (
                  <span key={t} className="border border-black/10 text-black/50 font-mono uppercase tracking-widest" style={{ fontSize: "clamp(0.42rem,0.75vw,0.58rem)", padding: "0.2rem 0.6rem" }}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ── Skills + Projects + Experience stacked over About ─────────── */}
      <div className="relative">

        {/* Skills */}
        <div>
          <SkillsSection />
        </div>

        {/* Projects */}
        <section
          id="projects"
          className="relative bg-[#111] overflow-hidden"
          style={{
            paddingTop: "clamp(3rem,6vw,6rem)",
            paddingBottom: "clamp(3rem,6vw,6rem)",
            boxShadow: "0 -20px 50px rgba(0,0,0,0.22)",
          }}
        >
          {/* Faint concentric on dark */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full">
            {[160, 320, 480, 640, 800].map((r) => (
              <circle key={r} cx="50%" cy="50%" r={r} fill="none" stroke="white" strokeWidth="0.6" style={{ opacity: 0.04 }} />
            ))}
          </svg>

          <div
            className="relative z-10 w-full"
            style={{ paddingLeft: "clamp(1.5rem,5vw,5rem)", paddingRight: "clamp(1.5rem,5vw,5rem)" }}
          >
            {/* Centered heading */}
            <div className="text-center border-b border-white/[0.07]" style={{ paddingBottom: "clamp(1rem, 2.5vw, 2.5rem)", marginBottom: "clamp(1.5rem, 3.5vw, 3.5rem)" }}>
              <h2 className="font-pastamore leading-none text-white" style={{ fontSize: "clamp(5rem, 14vw, 12rem)" }}>
                Projects<span style={{ color: "#FB9C28" }}>.</span>
              </h2>
            </div>

            {/* Project rows — hover reveals image */}
            <div className="divide-y divide-white/[0.06]">
              {PROJECTS.map((p, i) => (
                <ProjectRow key={p.title} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <div style={{ boxShadow: "0 -20px 50px rgba(0,0,0,0.10)" }}>
          <Experience />
        </div>
      </div>

      {/* ── Contact ──────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="relative bg-white overflow-hidden"
        style={{ paddingTop: "clamp(3rem,6vw,6rem)", paddingBottom: "clamp(3rem,6vw,6rem)" }}
      >
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full">
          {[120, 240, 360, 480].map((r) => (
            <circle key={r} cx="50%" cy="50%" r={r} fill="none" stroke="black" strokeWidth="0.6" style={{ opacity: 0.035 }} />
          ))}
        </svg>

        <div
          className="relative z-10 w-full"
          style={{ paddingLeft: "clamp(1.5rem,5vw,5rem)", paddingRight: "clamp(1.5rem,5vw,5rem)" }}
        >
          {/* Centered heading */}
          <div className="text-center border-b border-black/[0.07]" style={{ paddingBottom: "clamp(1rem, 2.5vw, 2.5rem)", marginBottom: "clamp(1.5rem, 3.5vw, 3.5rem)" }}>
            <h2 className="font-pastamore leading-none text-black" style={{ fontSize: "clamp(5rem, 14vw, 12rem)" }}>
              Contact<span style={{ color: "#FB9C28" }}>.</span>
            </h2>
          </div>

          {/* Two-column: stacks on mobile */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "clamp(2rem,4vw,4rem)",
              alignItems: "start",
            }}
          >
            {/* Left — copy + links */}
            <div>
              <p className="text-black/55 leading-relaxed" style={{ fontSize: "clamp(0.78rem,1.3vw,1rem)", marginBottom: "clamp(1.2rem,2.5vw,2.5rem)" }}>
                Looking for a Software Engineer × AI/ML Engineer for internships or technical collaboration?{" "}
                <Highlighter color="sky" delay={600}>Let&apos;s connect</Highlighter>.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(0.8rem,1.6vw,1.4rem)" }}>
                {[
                  { label: "EMAIL", href: "mailto:shauryatiwari120@gmail.com", text: "shauryatiwari120@gmail.com" },
                  { label: "LINKEDIN", href: "https://www.linkedin.com/in/shauryatiwari120/", text: "shauryatiwari120" },
                ].map(({ label, href, text }) => (
                  <div key={label}>
                    <p className="font-mono uppercase text-black/30 tracking-[0.3em]" style={{ fontSize: "clamp(0.5rem,0.8vw,0.6rem)", marginBottom: "0.15rem" }}>{label}</p>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FB9C28] transition-colors font-medium break-all" style={{ fontSize: "clamp(0.78rem,1.2vw,1rem)" }}>{text}</a>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="bg-black text-white" style={{ padding: "clamp(1.5rem,3.5vw,3.5rem) clamp(1.5rem,5vw,5rem)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
            gap: "clamp(1rem,2vw,2rem)",
            alignItems: "center",
          }}
        >
          <span className="font-black uppercase tracking-tight text-white" style={{ fontSize: "clamp(0.9rem,1.8vw,1.4rem)" }}>SHAURYA TIWARI</span>
          <div className="flex flex-wrap" style={{ gap: "clamp(0.8rem,1.8vw,1.8rem)" }}>
            {[
              { label: "GITHUB", href: "https://github.com/shaurya-tiwari" },
              { label: "LINKEDIN", href: "https://www.linkedin.com/in/shauryatiwari120/" },
              { label: "TWITTER", href: "https://x.com/Shauryatiwari77" },
              { label: "INSTAGRAM", href: "https://www.instagram.com/thisisshaurya_" },
            ].map(({ label, href }) => (

              <Link key={label} href={href} target="_blank" className="font-mono uppercase text-white/40 hover:text-white transition-colors tracking-widest" style={{ fontSize: "clamp(0.45rem,0.75vw,0.6rem)" }}>{label}</Link>
            ))}
          </div>
          <p className="font-mono text-white/30 tracking-widest text-right" style={{ fontSize: "clamp(0.45rem,0.75vw,0.6rem)" }}>© {new Date().getFullYear()} — NOIDA, IN</p>
        </div>
      </footer>
    </div>
  )
}



