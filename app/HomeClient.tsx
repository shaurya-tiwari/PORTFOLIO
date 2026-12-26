"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectsShowcase, type ShowcaseProject } from "@/components/ProjectsShowcase";
import { SkillsSection } from "@/sections/skills";
import { Hero } from "@/sections/hero";
import { Navbar } from "@/sections/navbar";
import { CertificationsPanel, ExperiencePanel } from "@/sections/experience";
import { ContactForm } from "@/sections/contact-form";
import { Cursor } from "@/components/shared/cursor";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { Highlighter } from "@/components/ui/highlighter";
import { SideTabs } from "@/components/shared/side-tabs";
import { GsapHeading } from "@/components/shared/gsap-primitives";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap, scrollToSection } from "@/lib/gsap";

const PROJECTS: ShowcaseProject[] = [
  {
    title: "DetectiveAI",
    discipline: "Computer Vision",
    tagline: "Observe fast. Respond first.",
    description:
      "Real-time surveillance intelligence pairing YOLOv8 object detection, DeepSORT multi-object tracking, and a temporal rule engine to surface weapons, crowd surges, and unattended baggage.",
    tags: ["Python", "YOLOv8", "DeepSORT", "OpenCV", "Hugging Face"],
    image: "/detective-ai-ss.webp",
    demoUrl: "https://github.com/shaurya-tiwari/DetectiveAI-camera",
    repoUrl: "https://github.com/shaurya-tiwari/DetectiveAI-camera",
    presentationUrl:
      "https://notebook.google.com/notebook/65c1456f-7f1d-4b82-a7c2-515cd2d4f277/artifact/b2c1c3d7-7504-42f2-8506-0999f7576980?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_",
  },
  {
    title: "Stickman Multiplayer Race",
    discipline: "Real-Time Web",
    tagline: "Built for 500+ live racers.",
    description:
      "High-frequency multiplayer browser race running on Node.js and Socket.io with sub-100ms state sync, containerized in Docker with GitHub Actions continuous delivery.",
    tags: ["React", "Node.js", "Socket.io", "Docker", "CI/CD"],
    image: "/project1.webp",
    demoUrl: "https://online-multiplayer-game-socket-io.onrender.com/",
    repoUrl: "https://github.com/shaurya-tiwari/ONLINE-MULTIPLAYER-GAME-socket.io-",
  },
  {
    title: "AI Resume ATS Optimiser",
    discipline: "GenAI · RAG",
    tagline: "Precision alignment, zero formatting loss.",
    description:
      "Semantic RAG pipeline powered by FAISS embeddings and LangChain, paired with an in-place python-docx rewriting engine that adapts copy while preserving typography.",
    tags: ["Python", "RAG", "FAISS", "LangChain", "python-docx"],
    image: "/pr1.webp",
    demoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
    repoUrl: "https://github.com/shaurya-tiwari/resume_analyzer",
  },
  {
    title: "RideShield",
    discipline: "InsurTech AI",
    tagline: "Zero-touch income protection.",
    description:
      "Parametric protection platform safeguarding gig workers' daily earnings by evaluating disruption signals, running anomaly checks, and automating instant payouts.",
    tags: ["FastAPI", "React", "PostgreSQL", "ML", "Docker"],
    image: "/ridesheild.webp",
    demoUrl: "https://ride-shield-hazel.vercel.app/",
    repoUrl:
      "https://github.com/shaurya-tiwari/RideShield-AI-Powered-Parametric-Income-Protection",
  },
  {
    title: "YouTube Analytics Explorer",
    discipline: "Media Interface",
    tagline: "Signal over noise.",
    description:
      "Clean video search and analytics experience built over the YouTube Data API for instant media inspection and discovery.",
    tags: ["React", "Tailwind CSS", "YouTube API"],
    image: "/tube.webp",
    demoUrl: "https://you-tube-api-rose.vercel.app/",
    repoUrl: "https://github.com/shaurya-tiwari/YouTube-API",
  },
];

const ABOUT_PILLARS = [
  {
    num: "01.",
    title: "AI & ML",
    body: "YOLOv8 & DeepSORT vision pipelines and FAISS RAG systems.",
  },
  {
    num: "02.",
    title: "Backend & Web",
    body: "500+ player Socket.io engines (<100ms), FastAPI & Next.js.",
  },
  {
    num: "03.",
    title: "Production",
    body: "Shipped hayateyecare.in via CI/CD; web ops & AI at ROI Gains.",
  },
  {
    num: "04.",
    title: "Art & Writing",
    body: "Graphite portraits, mythology studies & clarity essays.",
  },
];

export default function Portfolio() {
  const pageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const horizontalScatterRef = useRef<{ progress: number } | null>(null);

  useEffect(() => {
    try {
      sessionStorage.removeItem("__chunk_reload");
    } catch {
      // Ignore private browsing storage restrictions
    }

    registerGsap();
    const root = pageRef.current;
    const gallery = galleryRef.current;
    const track = trackRef.current;
    if (!root || !gallery || !track) return;

    // ── Intercept internal #anchor clicks so desktop glides horizontally cleanly ──
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      scrollToSection(href);
    };
    root.addEventListener("click", handleAnchorClick);

    if (prefersReducedMotion()) {
      return () => root.removeEventListener("click", handleAnchorClick);
    }

    const mm = gsap.matchMedia();

    // ── DESKTOP (>= 1024px): Single Pinned Horizontal Gallery Track ───────────
    mm.add("(min-width: 1024px)", () => {
      const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-h-panel]"));
      const panelCount = panels.length;
      const entered = new Set<number>();

      // Pre-set off-screen panel items cleanly so they glide in right on arrival
      panels.forEach((panel, idx) => {
        if (idx === 0) return;
        const items = panel.querySelectorAll<HTMLElement>("[data-panel-item]");
        if (items.length > 0) gsap.set(items, { y: 20, opacity: 0 });
        const inkLine = panel.querySelector<HTMLElement>(".timeline-ink-progress");
        if (inkLine) gsap.set(inkLine, { scaleY: 0 });
      });

      const revealPanel = (panel: HTMLElement, idx: number) => {
        if (entered.has(idx)) return;
        entered.add(idx);

        const items = panel.querySelectorAll<HTMLElement>("[data-panel-item]");
        if (items.length > 0) {
          gsap.to(items, {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.045,
            ease: GSAP_EASE.editorial,
            clearProps: "transform",
          });
        }

        // Trigger Highlighter marker washes inside arriving panel
        const hlWrappers = panel.querySelectorAll<HTMLElement>(".highlight-wrapper");
        hlWrappers.forEach((wrap, hIdx) => {
          const base = wrap.querySelector<HTMLElement>(".highlight-layer-base");
          const accent = wrap.querySelector<HTMLElement>(".highlight-layer-accent");
          if (!base || !accent) return;
          const tl = gsap.timeline({ delay: 0.16 + hIdx * 0.14 });
          tl.fromTo(base, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.56, ease: GSAP_EASE.sweep })
            .fromTo(accent, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.5, ease: GSAP_EASE.editorial }, "-=0.35");
        });

        // Draw Experience timeline ink stroke once panel slides in
        const inkLine = panel.querySelector<HTMLElement>(".timeline-ink-progress");
        if (inkLine) {
          gsap.to(inkLine, { scaleY: 1, duration: 0.85, ease: GSAP_EASE.sweep, delay: 0.1 });
        }
      };

      const checkVisiblePanels = (progress: number) => {
        if (entered.size >= panelCount - 1) return;
        const activePos = progress * (panelCount - 1);
        for (let i = 1; i < panelCount; i++) {
          if (entered.has(i)) continue;
          // Trigger smoothly as panel enters the right 82% of viewport (zero getBoundingClientRect!)
          if (activePos >= i - 0.82) {
            revealPanel(panels[i], i);
          }
        }
      };

      horizontalScatterRef.current = { progress: 0 };

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        force3D: true,
        scrollTrigger: {
          id: "horizontal-gallery",
          trigger: gallery,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (horizontalScatterRef.current && panelCount > 1) {
              horizontalScatterRef.current.progress = Math.min(
                1,
                self.progress * (panelCount - 1)
              );
            }
            checkVisiblePanels(self.progress);
          },
        },
      });

      // Reveal any panel already visible on mid-page refresh
      requestAnimationFrame(() => checkVisiblePanels(tween.scrollTrigger?.progress ?? 0));

      return () => {
        tween.kill();
        horizontalScatterRef.current = null;
      };
    });

    // ── MOBILE / TABLET (< 1024px): Clean Normal Vertical Scroll-Down ────────
    mm.add("(max-width: 1023px)", () => {
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 82%",
          once: true,
        },
      });

      aboutTl
        .fromTo(
          ".studio-nav-item",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: GSAP_EASE.settle }
        )
        .fromTo(
          ".studio-sketch",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.78, ease: GSAP_EASE.editorial },
          "-=0.3"
        )
        .fromTo(
          ".about-statement",
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.78, ease: GSAP_EASE.editorial },
          "-=0.5"
        )
        .fromTo(
          ".about-glass-sheet",
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: GSAP_EASE.editorial },
          "-=0.65"
        );

      gsap.fromTo(
        ".contact-giant-title",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.82,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: "#contact",
            start: "top 82%",
            once: true,
          },
        }
      );
    });

    return () => {
      root.removeEventListener("click", handleAnchorClick);
      mm.revert();
    };
  }, []);

  return (
    <main
      ref={pageRef}
      className="bg-white text-[#121212] font-body"
      style={{ overflowX: "clip", position: "relative" }}
    >
      <Cursor />
      <ScrollProgress />
      <Navbar />

      {/* ── Gallery Viewport: pinned horizontally on PC (>=1024px), vertical flow on mobile ── */}
      <div
        ref={galleryRef}
        className="relative w-full lg:h-screen lg:overflow-hidden"
      >
        <SideTabs />

        <div
          ref={trackRef}
          data-h-track
          className="relative flex flex-col lg:flex-row lg:flex-nowrap lg:h-screen lg:w-max lg:will-change-transform"
        >
          {/* ── Panel 0: Hero ────────────────────────────────────────────── */}
          <div
            id="hero"
            data-h-panel
            className="relative w-full lg:w-screen lg:h-screen lg:shrink-0 lg:overflow-hidden"
          >
            <Hero externalScatterRef={horizontalScatterRef} />
          </div>

          {/* ── Panel 1: Layered Studio + Character + Glass "About" ───────── */}
          <section
            id="about"
            data-h-panel
            className="panel-grad-about relative w-full lg:w-screen lg:h-screen lg:shrink-0 lg:flex lg:items-center lg:pt-12 overflow-x-clip py-7 sm:py-10 lg:py-0 scroll-mt-12"
          >
            <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16">
          {/* Layer Grid: Desktop Left Copy (hidden on mobile) + Center Character (z-15) + Right Frosted Glass "About" (z-20) */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-center">
            {/* Desktop Left Side (hidden on mobile so mobile stays ultra-compact with just boy + card) */}
            <div className="hidden lg:flex relative z-10 lg:col-span-5 flex-col justify-between gap-10">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <ul className="space-y-1 font-body text-[13px] text-black">
                  {[
                    { label: "Skills", href: "#skills" },
                    { label: "Projects", href: "#projects" },
                    { label: "Experience", href: "#experience" },
                    { label: "Contact", href: "#contact" },
                  ].map((item, i) => (
                    <li key={item.label} data-panel-item className="studio-nav-item">
                      <a
                        href={item.href}
                        className="group inline-flex items-center gap-2 hover:text-[#d97706] transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-block h-px bg-black transition-all duration-200 ${
                            i === 0 ? "w-4" : "w-0 group-hover:w-4"
                          }`}
                        />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>

                <p data-panel-item className="studio-nav-item font-code text-[10.5px] uppercase tracking-[0.14em] text-black/45 leading-relaxed">
                  Shaurya Tiwari · Noida, Delhi NCR
                </p>
              </div>

              {/* Bottom-Left Headline + Crisp Resume Narrative Summary (PC only) */}
              <div data-panel-item>
                <div className="overflow-hidden pb-1.5">
                  <h2 className="about-statement font-editorial font-normal tracking-[-0.03em] leading-[1.06] text-black text-[2.2rem]">
                    Shaping intelligent systems with{" "}
                    <Highlighter color="neon" delay={120}>
                      clarity, intention
                    </Highlighter>
                    , and craft.
                  </h2>
                </div>
                <p className="mt-2.5 font-body text-[13.5px] text-black/70 leading-[1.65] max-w-[40ch]">
                  AI &amp; Machine Learning (GenAI) Engineer and Full-Stack Developer in Noida, Delhi NCR — building computer vision pipelines, RAG workflows, and production web products.
                </p>
              </div>
            </div>

            {/* Dead-Center Character Layer (Desktop: sits cleanly between Left Statement & Overlapping Right Glass Card) */}
            <div data-panel-item className="hidden lg:flex lg:col-span-2 relative z-[15] items-center justify-center pointer-events-none">
              <Image
                src="/creator-illustration.webp"
                alt="Shaurya Tiwari - Editorial ink illustration working on a laptop"
                width={540}
                height={675}
                className="studio-sketch w-[195px] xl:w-[215px] max-w-none -ml-4 xl:-ml-6 h-auto mix-blend-multiply select-none"
              />
            </div>

            {/* Right / Mobile Main Column: Mobile Boy Overlap (z-15) + Background Script (z-0) + Compact Glass Card (z-20) */}
            <div className="lg:col-span-5 relative lg:-ml-4">
              {/* Mobile-only Seated Boy tucked smoothly behind top rim of the About glass card */}
              <div className="flex lg:hidden justify-center -mb-4 relative z-[15] pointer-events-none">
                <Image
                  src="/creator-illustration.webp"
                  alt="Shaurya Tiwari - Editorial ink illustration working on a laptop"
                  width={540}
                  height={675}
                  className="studio-sketch w-[112px] sm:w-[132px] h-auto mix-blend-multiply select-none"
                />
              </div>

              <div className="relative">
                {/* Layer 0 (z-0): Right-aligned background copy behind the About card so glass blur half-obscures it */}
                <div
                  aria-hidden="true"
                  className="about-bg-script pointer-events-none select-none absolute -left-1 -right-1 sm:left-2 sm:-right-4 -inset-y-3 sm:-inset-y-5 z-0 overflow-hidden px-3 py-2 flex flex-col justify-between text-black/[0.45]"
                >
                  <div className="space-y-2">
                    <p className="font-editorial text-xl sm:text-3xl lg:text-4xl tracking-[-0.03em] leading-[1.04]">
                      Computer vision, GenAI RAG &amp; real-time web systems.
                    </p>
                    <p className="font-code text-[9.5px] sm:text-[11px] leading-[1.7] uppercase tracking-[0.08em]">
                      SHAURYA TIWARI · DETECTIVEAI YOLOV8 DEEPSORT · STICKMAN 500+ SOCKET.IO · RESUME ATS RAG FAISS LANGCHAIN.
                    </p>
                  </div>

                  <div className="space-y-2 py-1.5">
                    <p className="font-body text-[11px] sm:text-[13.5px] leading-[1.65] font-medium">
                      Built end-to-end inference pipelines, containerized Node &amp; FastAPI backends with Docker and GitHub Actions CI/CD, and shipped production web interfaces.
                    </p>
                    <p className="font-code text-[9.5px] sm:text-[11px] leading-[1.7] uppercase tracking-[0.08em]">
                      NEXT.JS · REACT · PYTHON · OPENCV · HUGGING FACE · CHARCOAL PORTRAITS · CLARITY ESSAYS.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="font-editorial italic text-lg sm:text-2xl lg:text-3xl tracking-[-0.02em] leading-[1.06]">
                      Engineering meets expressive craft.
                    </p>
                    <p className="font-code text-[9.5px] sm:text-[10px] leading-[1.65] uppercase tracking-[0.09em]">
                      PRODUCTION AI PIPELINES · SUB-100MS REAL-TIME STATE · NOIDA, IN.
                    </p>
                  </div>
                </div>

                {/* Layer 2 (z-20): Compact Translucent Frosted Glass "About" Sheet (slightly tilted on mobile too) */}
                <div
                  style={{
                    backdropFilter: "blur(4.5px) saturate(1.3)",
                    WebkitBackdropFilter: "blur(4.5px) saturate(1.3)",
                  }}
                  data-panel-item
                  className="about-glass-sheet relative z-20 w-full rotate-[0.9deg] lg:rotate-[0.4deg] rounded-xl bg-gradient-to-br from-white/30 via-white/[0.12] to-white/[0.06] border border-white/90 shadow-[0_22px_55px_-24px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.09] p-4 sm:p-6 md:p-7"
                >
                  <div className="mb-2.5 sm:mb-4">
                    <h3 className="font-editorial text-2xl sm:text-3xl md:text-4xl tracking-[-0.025em] text-black">
                      About
                    </h3>
                  </div>

                  <div className="divide-y divide-black/[0.14] border-y border-black/[0.14]">
                    {ABOUT_PILLARS.map((row) => (
                      <div
                        key={row.num}
                        className="grid grid-cols-[24px_1fr] sm:grid-cols-[28px_108px_1fr] gap-x-2 gap-y-0.5 py-2 sm:py-2.5 items-baseline"
                      >
                        <span className="font-code text-[10px] sm:text-[11px] text-black/70 tabular-nums">
                          {row.num}
                        </span>
                        <span className="font-body text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] text-black">
                          {row.title}
                        </span>
                        <p className="col-start-2 sm:col-start-auto font-body text-[11px] sm:text-[12.5px] font-medium text-black/90 leading-[1.45] sm:leading-[1.5]">
                          {row.body}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Links & Contact Bar inside the elevated About glass sheet */}
                  <div className="pt-3 mt-0.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 font-body text-[11px] sm:text-xs font-medium text-black/90">
                      <Link
                        href="https://github.com/shaurya-tiwari"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[#d97706] transition-colors"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                      </Link>
                      <Link
                        href="https://www.linkedin.com/in/shauryatiwari120/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[#d97706] transition-colors"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/artworks"
                        className="inline-flex items-center gap-0.5 hover:text-[#d97706] transition-colors"
                      >
                        <span>Artworks</span>
                        <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/articles"
                        className="inline-flex items-center gap-0.5 hover:text-[#d97706] transition-colors"
                      >
                        <span>Articles</span>
                        <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                      </Link>
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 rounded-full bg-black text-white px-3 py-1 sm:px-3.5 sm:py-1.5 font-body text-[11px] sm:text-xs font-medium hover:bg-[#FB9C28] hover:text-black transition-colors duration-200"
                    >
                      <span>Contact me</span>
                      <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

          {/* ── Panel 2: Tech Stack & Skills ────────────────────────────── */}
          <div
            data-h-panel
            className="w-full lg:w-screen lg:h-screen lg:shrink-0 lg:overflow-hidden"
          >
            <SkillsSection />
          </div>

          {/* ── Panel 3: Projects ───────────────────────────────────────── */}
          <section
            id="projects"
            data-h-panel
            className="panel-grad-projects relative w-full lg:w-screen lg:h-screen lg:shrink-0 lg:flex lg:items-center lg:pt-12 overflow-x-clip py-8 sm:py-12 lg:py-0 scroll-mt-12"
          >
            <div className="mx-auto w-full max-w-7xl px-2.5 sm:px-6 md:px-12 lg:px-16">
              <GsapHeading title="Projects" className="mb-5 sm:mb-8 md:mb-10 px-1.5 sm:px-0" />

              <ProjectsShowcase projects={PROJECTS} defaultIndex={0} />
            </div>
          </section>

          {/* ── Panel 4: Experience Timeline ────────────────────────────── */}
          <div
            data-h-panel
            className="w-full lg:w-screen lg:h-screen lg:shrink-0 lg:overflow-hidden"
          >
            <ExperiencePanel />
          </div>

          {/* ── Panel 5: Verified Certifications ────────────────────────── */}
          <div
            data-h-panel
            className="w-full lg:w-screen lg:h-screen lg:shrink-0 lg:overflow-hidden"
          >
            <CertificationsPanel />
          </div>

          {/* ── Panel 6: Contact Me (sized cleanly to fit 1366×768+) ─────── */}
          <section
            id="contact"
            data-h-panel
            className="relative w-full lg:w-screen lg:h-screen lg:shrink-0 lg:flex lg:items-center bg-white overflow-x-clip pt-10 sm:pt-16 lg:pt-16 pb-8 sm:pb-12 lg:pb-6 scroll-mt-12"
          >
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16">
              {/* Monumental Display Headline */}
              <div className="overflow-hidden pb-2.5 sm:pb-3 mb-6 sm:mb-10 lg:mb-8 border-b border-black/[0.08]">
                <h2
                  data-panel-item
                  className="contact-giant-title font-body font-bold tracking-[-0.045em] leading-[0.94] text-black text-[2.45rem] sm:text-[5rem] lg:text-[4.75rem] xl:text-[6rem]"
                >
                  Contact me
                </h2>
              </div>

              {/* Swiss 2-Column Split (left meta PC-only so mobile goes straight into form cleanly) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start pb-8 sm:pb-14 lg:pb-8">
                <div className="hidden lg:block lg:col-span-4 space-y-5 pt-1">
                  <div data-panel-item className="contact-meta-item">
                    <p className="font-body text-xs text-black/45 mb-1">
                      Studio Base
                    </p>
                    <p className="font-body text-sm text-black font-medium">
                      Noida, Delhi NCR, India
                    </p>
                  </div>

                  <div data-panel-item className="contact-meta-item">
                    <p className="font-body text-xs text-black/45 mb-1">
                      Focus
                    </p>
                    <p className="font-body text-sm text-black/80 leading-relaxed">
                      AI/ML &amp; GenAI Engineering<br />
                      Full-Stack Products<br />
                      Visual Direction
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <ContactForm />
                </div>
              </div>

              {/* Direct Email & Handles Strip */}
              <div
                data-panel-item
                className="py-5 sm:py-6 lg:py-5 border-t border-black/[0.12] flex flex-col md:flex-row md:items-baseline justify-between gap-4 sm:gap-5"
              >
                <a
                  href="mailto:shauryatiwari120@gmail.com"
                  className="group inline-flex items-baseline gap-2 font-body font-bold tracking-[-0.03em] text-lg sm:text-3xl lg:text-[2rem] text-black hover:text-[#d97706] transition-colors break-all"
                >
                  <span>shauryatiwari120@gmail.com</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-body font-semibold text-xs sm:text-sm text-black">
                  <Link
                    href="https://github.com/shaurya-tiwari"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d97706] transition-colors"
                  >
                    GitHub
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/shauryatiwari120/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d97706] transition-colors"
                  >
                    LinkedIn
                  </Link>
                  <Link
                    href="https://x.com/Shauryatiwari77"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d97706] transition-colors"
                  >
                    X / Twitter
                  </Link>
                  <Link
                    href="https://www.instagram.com/thisisshaurya_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d97706] transition-colors"
                  >
                    Instagram
                  </Link>
                </div>
              </div>

              {/* Closing Colophon Row */}
              <footer className="pt-4 sm:pt-5 lg:pt-4 border-t border-black/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs text-black/45">
                <div className="flex flex-wrap items-center gap-6">
                  <span>© 2026 Shaurya Tiwari</span>
                  <Link href="/artworks" className="hover:text-black transition-colors">
                    Artworks
                  </Link>
                  <Link href="/articles" className="hover:text-black transition-colors">
                    Articles
                  </Link>
                </div>
                <a href="#hero" className="underline underline-offset-4 hover:text-black transition-colors">
                  Back to start
                </a>
              </footer>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
