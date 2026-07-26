"use client";

import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import Link from "next/link"

import { SkillBadge } from "@/components/ui/skill-badge"
import { Hero } from "@/sections/hero"
import { Navbar } from "@/sections/navbar"
import { Cursor } from "@/components/shared/cursor"
import { ScrollProgress } from "@/components/shared/scroll-progress"
import { RedBannerHeading } from "@/components/ui/red-banner-heading"
import { VerticalLabel } from "@/components/shared/vertical-label"
import { Projects } from "@/sections/projects"
import { Parallax } from "@/components/shared/parallax"
import { Highlighter } from "@/components/ui/highlighter"

const Experience = dynamic(() => import("@/sections/experience").then(mod => mod.Experience), { ssr: true })
const ContactForm = dynamic(() => import("@/sections/contact-form").then(mod => mod.ContactForm), { ssr: true })

const PageSection = ({
  children,
  index,
  bgColor = "bg-background",
  showShadow = false,
  isSticky = true,
  align = "center"
}: {
  children: React.ReactNode;
  index: number;
  bgColor?: string;
  showShadow?: boolean;
  isSticky?: boolean;
  align?: "center" | "start";
}) => {
  return (
    <motion.section
      style={{ zIndex: index * 10 }}
      className={`${isSticky ? "sticky top-0" : "relative"} min-h-screen w-full flex flex-col ${align === "center" ? "justify-center" : "justify-start pt-20 lg:pt-32"} overflow-visible border-t border-black/5 ${bgColor} ${showShadow ? "shadow-[0_-150px_200px_rgba(0,0,0,0.1)]" : ""} group`}
    >
      {children}
    </motion.section>
  );
};

const PROJECTS = [
  {
    title: "RideShield — AI-Powered Parametric Income Protection for Gig Delivery Workers",
    description: "RideShield is an AI-powered parametric insurance platform that protects gig delivery workers’ income in real time. It monitors disruption signals (rain, extreme heat, AQI, traffic, platform outages), validates events via multi-signal confidence checks, runs fraud/anomaly detection (GPS spoofing), and auto-generates zero-touch claims with instant payouts.",
    tags: ["Python", "FastAPI", "React.js", "PostgreSQL", "Machine Learning", "Fraud Detection", "Parametric Insurance", "Docker", "Razorpay", "Leaflet.js"],
    image: "/ridesheild.webp",
    demoUrl: "https://ride-shield-hazel.vercel.app/",
    repoUrl: "https://github.com/shaurya-tiwari/RideShield-AI-Powered-Parametric-Income-Protection",
  },
  {
    title: " KORA Apparel E‑commerce Online Clothing Store (Full‑Stack) startup , Not hosted yet ",
    description: "Kora Apparel is a startup-focused e‑commerce platform built to help an apparel brand launch and validate online sales quickly. It delivers a modern storefront experience where customers can browse collections, view product details, manage a cart, and complete checkout, with a codebase structured for fast iteration and scaling (new categories, inventory updates, promotions, and future add-ons like accounts and order tracking)",
    tags: ["Next.js", "Tailwind CSS", "REST API", "MongoDB ", "JWT", "ioredis", "docker", "CICD"],
    image: "/koraimg.webp",
    demoUrl: "https://kora-apparel-frontend.onrender.com/",
    repoUrl: "https://github.com/shaurya-tiwari/Kora-Apparel",
  },
  {
    title: "AI Resume Analyzer",
    description: "Job Description Based Resume Evaluation. Analyzes resumes against job descriptions to evaluate skill match and technical relevance.",
    tags: ["Python", "Spacy", "perplexity API", "streamlit", "PDFplumber"],
    image: "/pr1.webp",
    demoUrl: "https://github.com/shaurya-tiwari/genai-image-app",
    repoUrl: "https://github.com/shaurya-tiwari/genai-image-app",
  },
  {
    title: "Gen AI Image App",
    description: "Offline Image Captioning lightweight app that generates AI descriptions.",
    tags: ["FastAPI", "Hugging Face", "Python"],
    image: "/img1.webp",
    demoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
    repoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
  },
  {
    title: "Stickman Race",
    description: "A real-time 2D Online multiplayer game.",
    tags: ["React.js", "socket.io", "node.js"],
    image: "/project1.webp",
    demoUrl: "https://online-multiplayer-game-socket-io.onrender.com/",
    repoUrl: "https://github.com/shaurya-tiwari/ONLINE-MULTIPLAYER-GAME-socket.io-",
  },
  {
    title: "YouTube Analytics",
    description: "Fetches and displays YouTube videos based on user searches with deep data integration.",
    tags: ["react.js", "tailwind CSS", "YouTube API"],
    image: "/tube.webp",
    demoUrl: "https://you-tube-api-rose.vercel.app/",
    repoUrl: "https://github.com/shaurya-tiwari/YouTube-API",
  },
]

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Cursor />
      <ScrollProgress />
      <Navbar />

      {/* Hero Section — full viewport */}
      <Hero />

      {/* Section 02: About — Architecture-style editorial layout */}
      <section
        id="about"
        className="relative w-full bg-white overflow-hidden z-20 min-h-screen"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        {/* ── Absolutely positioned ABOUT text — free from any container ── */}
        <div
          className="absolute top-0 left-0 bottom-0 pointer-events-none select-none z-0"
          style={{ transform: "translateX(-25%)" }}
        >
          <span
            className="font-black text-black uppercase block h-full"
            style={{
              fontSize: "clamp(7rem,16vw,15rem)",
              writingMode: "vertical-rl",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            About
          </span>
        </div>

        {/* ── Content — padded left so it clears the visible part of the text ── */}
        <div className="relative z-10 py-16 pr-8 lg:pr-16" style={{ paddingLeft: "clamp(80px, 10vw, 160px)" }}>
          {/* Top meta row */}
          <div className="flex items-baseline justify-between mb-12 pb-6 border-b border-black/10">
            <div>
              <p className="uppercase tracking-[0.18em] leading-tight" style={{ fontWeight: 100 }}>
                <span className="text-3xl md:text-4xl" style={{ color: "#FB9C28", fontWeight: 100 }}>Hello,</span>
                <span className="text-3xl md:text-4xl text-black font-black"> This is Shaurya</span>
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-black/40 mt-2">
                AI / ML Engineer × Full-Stack Developer
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-black/25 hidden md:block">
              02 — Context
            </span>
          </div>

          {/* Two-column body */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-12">

            {/* Left info column */}
            <div className="md:col-span-4 space-y-8">
              <div className="space-y-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-black/30">Location</p>
                <p className="text-sm text-black/70">Noida, Uttar Pradesh</p>
                <p className="font-mono text-xs text-black/35">GMT +5:30</p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-black/30">Email</p>
                <a
                  href="mailto:shauryatiwari120@gmail.com"
                  className="text-sm text-black/70 hover:text-black transition-colors break-all"
                >
                  shauryatiwari120@gmail.com
                </a>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-black/30">Availability</p>
                <p className="text-sm text-black/70">Open to Internship</p>
                <p className="text-sm text-black/70">&amp; Part-time roles</p>
              </div>

              <div className="h-px bg-black/8 w-full" />

              {/* Core skills list */}
              <div className="space-y-2">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-black/30 mb-3">Core Stack</p>
                {[
                  "Python / Java",
                  "React / Next.js / Node.js",
                  "Machine Learning",
                  "LLM Fine-Tuning",
                  "RAG / LangChain",
                  "Docker / DevOps",
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-black/30 flex-shrink-0" />
                    <span className="text-xs text-black/60">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right bio column */}
            <div className="md:col-span-8 space-y-8">
              {/* Bio */}
              <div className="space-y-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-black/30">Biography</p>
                <p className="text-base text-black/65 leading-relaxed">
                  I operate across the entire technology stack, balancing heavy data computation
                  with pixel-perfect frontend design. I specialize in building complex AI systems —
                  from model training, LLM fine-tuning, and Deep Learning to deploying intelligent
                  RAG architectures using modern MLOps.
                </p>
                <p className="text-base text-black/65 leading-relaxed">
                  I pair this AI expertise with robust full-stack engineering using Next.js, Node.js,
                  and DevOps workflows to build scalable, zero-downtime applications. Engineering, for
                  me, is as much an art as a science.
                </p>
                <p className="text-base text-black/65 leading-relaxed">
                  When I&apos;m not writing code or deploying containers, my creativity flows onto the canvas
                  as a <span className="text-black font-medium">Greek mythological sketch artist</span>.
                  I believe true innovation lives at the intersection of structured logic and
                  unbounded creativity.
                </p>
              </div>



              {/* Interests */}
              <div className="space-y-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-black/30">Interests</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Generative AI", "MLOps", "System Design", "Open Source",
                    "Greek Mythology", "Sketch Art", "DSA",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="border border-black/12 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-black/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Layer Overlay Container - Z-index 30 ensures it's above Bio when it arrives */}
      <div className="relative z-30">
        {/* Layer 01 - Stack Skills: Pinned Base Layer */}
        <PageSection index={1} bgColor="bg-background" isSticky={true} align="start">
          <div id="skills" className="px-4 lg:px-12 w-full relative">
            <VerticalLabel number="03" text="EXPERTISE" />
            <RedBannerHeading title="STACK" subtitle="03 — EXPERTISE" />
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 border-t border-black/10 mt-8">
              <SkillBadge name="Java / Python" level={90} />
              <SkillBadge name="Backend" level={90} />
              <SkillBadge name="Frontend" level={80} />
              <SkillBadge name="Problem Solving / DSA" level={75} />
              <SkillBadge name="Generative AI" level={70} />
              <SkillBadge name="Machine Learning" level={70} />
              <SkillBadge name="RAG / MCP / LangChain / LangGraph" level={55} />
            </div>
          </div>
        </PageSection>

        {/* Layer 02 - Projects: Covers the Stack Layer */}
        <PageSection index={2} bgColor="bg-[#2C2C2C]" showShadow={true} isSticky={false}>
          <div id="projects" className="px-4 lg:px-12 w-full text-[#F5F5DC] relative">
            <VerticalLabel number="04" text="WORK" />
            <RedBannerHeading title="PROJECTS" subtitle="04 — WORK" />
            <div className="mt-8">
              <Projects projects={PROJECTS} />
            </div>
          </div>
        </PageSection>

        {/* Layer 03 - Experience: Covers the Projects Layer */}
        <PageSection index={3} bgColor="bg-background" showShadow={true} isSticky={false}>
          <div id="experience" className="px-4 lg:px-12 w-full relative pt-24 lg:pt-48">
            <VerticalLabel number="05" text="JOURNEY" />
            <Parallax speed={-0.05}>
              <RedBannerHeading title="EXPERIENCE" subtitle="05 — JOURNEY" />
              <div className="mt-12 w-full max-w-4xl">
                <Experience />
              </div>
            </Parallax>
          </div>
        </PageSection>
      </div>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-24 relative w-full px-4 lg:px-12">
        <VerticalLabel number="06" text="CONTACT" />
        <Parallax speed={0.05}>
          <div className="designer-grid items-center">
            <div className="col-span-12 lg:col-span-6">
              <RedBannerHeading title="CONTACT" subtitle="06 — CONTACT" />
              <div className="mt-8 space-y-12">
                <p className="text-2xl text-muted-foreground italic max-w-md">
                  Looking for a Software Engineer × AI/ML Engineer for internships or technical collaboration?  <Highlighter color="sky" delay={600}>Let's connect</Highlighter>.
                </p>

                <div className="space-y-4">
                  <div className="group flex items-center gap-6">
                    <div className="mono-label !text-foreground/40">EMAIL</div>
                    <a href="mailto:shauryatiwari120@gmail.com" className="text-2xl hover:text-primary transition-colors">shauryatiwari120@gmail.com</a>
                  </div>
                  <div className="group flex items-center gap-6">
                    <div className="mono-label !text-foreground/40">LINKEDIN</div>
                    <a href="https://www.linkedin.com/in/shauryatiwari120/" target="_blank" className="text-2xl hover:text-primary transition-colors">shauryatiwari120</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6 mt-12 lg:mt-0">
              <ContactForm />
            </div>
          </div>
        </Parallax>
      </section>

      {/* Footer */}
      <Parallax speed={-0.1}>
        <footer className="bg-black text-white py-12 px-4 lg:px-12 border-t border-white/10 rounded-l">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="mono-label text-white text-2xl tracking-tighter">SHAURYA TIWARI</div>
            <div className="flex gap-8 flex-wrap">
              <Link href="https://github.com/shaurya-tiwari" target="_blank" className="mono-label text-white hover:text-white/70 transition-colors">GITHUB</Link>
              <Link href="https://www.linkedin.com/in/shauryatiwari120/" target="_blank" className="mono-label text-white hover:text-white/70 transition-colors">LINKEDIN</Link>
              <Link href="https://x.com/Shauryatiwari77" target="_blank" className="mono-label text-white hover:text-white/70 transition-colors">TWITTER</Link>
              <Link href="https://www.instagram.com/thisisshaurya_?igsh=MWxmMXltNDFjMmVp&utm_source=qr" target="_blank" className="mono-label text-white hover:text-white/70 transition-colors">INSTAGRAM</Link>
            </div>
            <div className="mono-label text-white/60">© {new Date().getFullYear()} — NOIDA, IN</div>
          </div>
        </footer>
      </Parallax >
    </div >
  )
}
