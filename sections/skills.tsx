"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { Sparkles, Cpu, Globe, Terminal, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/scripts/lib/utils";
import { VerticalLabel, DotGrid } from "@/components/shared/vertical-label";

// ── Data ─────────────────────────────────────────────────────────────────────

interface SkillPillar {
  id: string;
  number: string;
  shortCode: string;
  title: string;
  subtitle: string;
  highlight: string;
  icon: typeof Sparkles;
  theme: "black" | "orange" | "dark" | "gray";
  skills: string[];
}

const PILLARS: SkillPillar[] = [
  {
    id: "gen-ai",
    number: "01",
    shortCode: "GEN AI",
    title: "GEN AI & AGENTS",
    subtitle: "RAG Pipelines & Autonomous Multi-Agent Workflows",
    highlight: "Autonomous Workflows",
    icon: Sparkles,
    theme: "black",
    skills: [
      "RAG Pipelines",
      "LangChain",
      "LangGraph",
      "Vector DBs (FAISS)",
      "MCP Protocol",
      "Prompt Engineering",
      "LLM Fine-Tuning",
    ],
  },
  {
    id: "machine-learning",
    number: "02",
    shortCode: "ML & CV",
    title: "MACHINE LEARNING",
    subtitle: "Computer Vision & Deep Learning Models",
    highlight: "Vision & Deep Learning",
    icon: Cpu,
    theme: "orange",
    skills: [
      "PyTorch",
      "YOLOv8",
      "OpenCV",
      "Scikit-Learn",
      "Deep Learning",
      "NLP / Spacy",
      "NumPy & Pandas",
    ],
  },
  {
    id: "full-stack",
    number: "03",
    shortCode: "FULL STACK",
    title: "FULL STACK & APIS",
    subtitle: "High-Performance Next.js & Distributed Backends",
    highlight: "Full-Stack Architecture",
    icon: Globe,
    theme: "dark",
    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Socket.io",
    ],
  },
  {
    id: "devops-cloud",
    number: "04",
    shortCode: "DEVOPS",
    title: "DEVOPS & CLOUD",
    subtitle: "CI/CD Automation & Docker Containerization",
    highlight: "CI/CD & Cloud Deploy",
    icon: Terminal,
    theme: "gray",
    skills: [
      "Docker",
      "GitHub Actions",
      "Linux / Bash",
      "Vercel",
      "Render",
      "Redis",
      "Nginx",
    ],
  },
];

const CORE_STACK = [
  "Python",
  "Java",
  "TypeScript",
  "SQL",
  "Data Structures & Algorithms",
  "System Design",
  "Git & GitHub",
  "REST Architecture",
];

// ── Theme Config ─────────────────────────────────────────────────────────────

const THEME = {
  black: {
    card: "bg-black text-white border-zinc-800 shadow-2xl shadow-black/40",
    num: "text-[#FB9C28]",
    sub: "text-zinc-400",
    badge: "bg-white/10 text-zinc-100 border-white/15 hover:bg-[#FB9C28] hover:text-black hover:border-[#FB9C28]",
    icon: "text-[#FB9C28]",
    ring: "border-white/20 bg-white/5",
    activeTab: "bg-black text-white border-black shadow-md",
  },
  orange: {
    card: "bg-[#FB9C28] text-black border-[#FB9C28] shadow-2xl shadow-[#FB9C28]/25",
    num: "text-black font-black",
    sub: "text-black/85 font-bold",
    badge: "bg-black text-white border-black hover:bg-white hover:text-black",
    icon: "text-black",
    ring: "border-black/20 bg-black/5",
    activeTab: "bg-[#FB9C28] text-black border-[#FB9C28] shadow-md",
  },
  dark: {
    card: "bg-[#18181B] text-white border-zinc-700 shadow-2xl shadow-black/30",
    num: "text-[#FB9C28]",
    sub: "text-zinc-400",
    badge: "bg-zinc-800 text-zinc-200 border-zinc-600 hover:bg-[#FB9C28] hover:text-black hover:border-[#FB9C28]",
    icon: "text-[#FB9C28]",
    ring: "border-white/20 bg-white/5",
    activeTab: "bg-[#18181B] text-white border-zinc-700 shadow-md",
  },
  gray: {
    card: "bg-zinc-100 text-black border-zinc-300 shadow-2xl shadow-zinc-300/40",
    num: "text-zinc-500 font-bold",
    sub: "text-zinc-600",
    badge: "bg-white text-zinc-900 border-zinc-300 hover:bg-black hover:text-white hover:border-black",
    icon: "text-black",
    ring: "border-black/20 bg-black/5",
    activeTab: "bg-zinc-900 text-white border-zinc-900 shadow-md",
  },
} as const;

// ── Scroll Budget ────────────────────────────────────────────────────────────
const PX_PER_CARD = 1400;
const TOTAL_SCROLL_BUDGET = PX_PER_CARD * PILLARS.length; // 5600px total

// ── Main Section ─────────────────────────────────────────────────────────────

export function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const rafId = useRef(0);

  const isLocked = useRef(false);
  const hasCompleted = useRef(false);

  // ── Lenis helpers ──
  const lockLenis = useCallback(() => {
    if ((window as any).lenis) (window as any).lenis.stop();
  }, []);
  const unlockLenis = useCallback(() => {
    if ((window as any).lenis) (window as any).lenis.start();
  }, []);

  // ── Smooth interpolation loop (lerp) ──
  useEffect(() => {
    const lerp = () => {
      const diff = targetProgress.current - currentProgress.current;
      currentProgress.current += diff * 0.12;

      if (Math.abs(diff) < 0.0005) {
        currentProgress.current = targetProgress.current;
      }

      setProgress(currentProgress.current);

      // Compute active step based on progress
      const step = Math.min(
        Math.floor(currentProgress.current * PILLARS.length),
        PILLARS.length - 1
      );
      if (hoveredIdx === null) {
        setActiveTabIdx(step);
      }

      rafId.current = requestAnimationFrame(lerp);
    };

    rafId.current = requestAnimationFrame(lerp);
    return () => cancelAnimationFrame(rafId.current);
  }, [hoveredIdx]);

  // ── IntersectionObserver: lock when section enters viewport ──
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasCompleted.current && !isLocked.current) {
          isLocked.current = true;
          lockLenis();
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [lockLenis]);

  // ── Wheel: accumulate deltaY into continuous progress ──
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!isLocked.current) return;

      if (targetProgress.current <= 0 && e.deltaY < 0) {
        isLocked.current = false;
        unlockLenis();
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const delta = e.deltaY / TOTAL_SCROLL_BUDGET;
      targetProgress.current = Math.max(0, Math.min(1, targetProgress.current + delta));

      if (targetProgress.current >= 1 && e.deltaY > 0) {
        targetProgress.current = 1;
        setTimeout(() => {
          isLocked.current = false;
          hasCompleted.current = true;
          unlockLenis();
        }, 200);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", handleWheel, { capture: true });
  }, [unlockLenis]);

  // ── Touch: smooth gesture tracking for phone screens ──
  useEffect(() => {
    let lastTouchY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isLocked.current) return;

      const currentY = e.touches[0].clientY;
      const deltaY = lastTouchY - currentY;
      lastTouchY = currentY;

      if (targetProgress.current <= 0 && deltaY < 0) {
        isLocked.current = false;
        unlockLenis();
        return;
      }

      e.preventDefault();

      const delta = (deltaY * 1.6) / TOTAL_SCROLL_BUDGET;
      targetProgress.current = Math.max(0, Math.min(1, targetProgress.current + delta));

      if (targetProgress.current >= 1 && deltaY > 0) {
        targetProgress.current = 1;
        setTimeout(() => {
          isLocked.current = false;
          hasCompleted.current = true;
          unlockLenis();
        }, 200);
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [unlockLenis]);

  // ── Desktop Card Timeline Calculations ──
  const numCards = PILLARS.length;
  const sliceSize = 1 / numCards;

  const cardMetrics = PILLARS.map((_, i) => {
    const cycleStart = i * sliceSize;

    if (progress === 0 && hoveredIdx === null) {
      return {
        flexWeight: i === 0 ? 3.8 : 1.0,
        isExpanded: i === 0,
      };
    }

    if (hoveredIdx !== null) {
      return {
        flexWeight: i === hoveredIdx ? 3.8 : 1.0,
        isExpanded: i === hoveredIdx,
      };
    }

    const localProg = Math.min(1, Math.max(0, (progress - cycleStart) / sliceSize));
    let flexWeight = 1.0;

    if (progress >= cycleStart) {
      if (i === numCards - 1) {
        const enterProg = Math.min(1, localProg / 0.4);
        flexWeight = 1.0 + (3.8 - 1.0) * enterProg;
      } else {
        if (localProg <= 0.5) {
          const expandProg = localProg / 0.5;
          flexWeight = 1.0 + (3.8 - 1.0) * expandProg;
        } else {
          const collapseProg = (localProg - 0.5) / 0.5;
          flexWeight = 3.8 - (3.8 - 1.0) * collapseProg;
        }
      }
    }

    const isExpanded = flexWeight > 2.0;

    return {
      flexWeight,
      isExpanded,
    };
  });

  // Current active pillar on mobile
  const activePillar = PILLARS[activeTabIdx];
  const activeTheme = THEME[activePillar.theme];
  const ActiveIcon = activePillar.icon;

  return (
    <div
      ref={sectionRef}
      id="skills"
      className="relative w-full bg-white overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      <DotGrid />

      {/* Vertical Skills Label in background */}
      <VerticalLabel text="Skills" />

      {/* Main Content Container */}
      <div
        className="relative z-20 flex flex-col py-4 md:py-8 px-3.5 sm:px-6 md:pr-12 lg:pr-16 justify-between w-full h-full"
        style={{ minHeight: "100vh" }}
      >
        {/* Left alignment offset for desktop label */}
        <div className="flex flex-col flex-1 justify-between w-full h-full md:pl-[calc(clamp(7rem,16vw,15rem)*0.75+4px)]">
          
          {/* ── Top Header Row ── */}
          <div className="flex items-center justify-between mb-3 px-0.5 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FB9C28] animate-pulse" />
              <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] text-black uppercase">
                Engineering Pillars
              </span>
            </div>

            {/* Desktop Step Badges */}
            <div className="hidden md:flex items-center gap-2">
              {PILLARS.map((pillar, i) => {
                const isActive = (hoveredIdx === i) || (hoveredIdx === null && (progress === 0 ? i === 0 : i === activeTabIdx));

                return (
                  <button
                    key={pillar.id}
                    onClick={() => {
                      setHoveredIdx(i);
                      setActiveTabIdx(i);
                    }}
                    className={cn(
                      "px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-all",
                      isActive
                        ? "bg-black text-[#FB9C28] shadow-md scale-105"
                        : "bg-zinc-100 text-zinc-800 border border-zinc-300 hover:bg-zinc-200"
                    )}
                  >
                    {pillar.number} // {pillar.shortCode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── DESKTOP VIEW (md:): 4-Column Expanding Flex Deck ── */}
          <div className="hidden md:flex gap-3.5 flex-1 w-full my-auto overflow-hidden items-stretch min-h-[420px] max-h-[500px]">
            {PILLARS.map((pillar, i) => {
              const t = THEME[pillar.theme];
              const Icon = pillar.icon;
              const { isExpanded, flexWeight } = cardMetrics[i];

              return (
                <div
                  key={pillar.id}
                  onMouseEnter={() => {
                    setHoveredIdx(i);
                    setActiveTabIdx(i);
                  }}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={cn(
                    "relative rounded-2xl border p-5 flex flex-col justify-between overflow-hidden",
                    "cursor-pointer select-none min-w-0",
                    "transition-[flex,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    t.card,
                    isExpanded ? "ring-2 ring-black/10 shadow-2xl" : "hover:opacity-90"
                  )}
                  style={{
                    flex: `${Math.max(0.0001, flexWeight)} 1 0%`,
                  }}
                >
                  {/* Number & Icon */}
                  <div className="flex items-center justify-between flex-shrink-0 mb-2">
                    <span className={cn("font-mono text-xs font-bold tracking-widest", t.num)}>
                      // {pillar.number}
                    </span>
                    <div className={cn("w-8 h-8 rounded-full border flex items-center justify-center", t.ring)}>
                      <Icon className={cn("w-4 h-4", t.icon)} />
                    </div>
                  </div>

                  {/* Collapsed Spine Label */}
                  {!isExpanded && (
                    <div className="my-auto flex items-center justify-center flex-1 py-2 overflow-hidden select-none">
                      <span
                        className={cn(
                          "font-black uppercase tracking-[0.18em] text-xs [writing-mode:vertical-rl] rotate-180 whitespace-nowrap opacity-90",
                          t.num
                        )}
                      >
                        {pillar.shortCode}
                      </span>
                    </div>
                  )}

                  {/* Expanded Title & Subtitle */}
                  <div
                    className={cn(
                      "flex-shrink-0 my-auto py-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isExpanded ? "opacity-100 block" : "opacity-0 hidden"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <h3 className="font-black uppercase tracking-tight whitespace-nowrap overflow-hidden text-ellipsis text-xl lg:text-2xl">
                        {pillar.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 opacity-70 flex-shrink-0" />
                    </div>
                    <p className={cn("font-mono text-[10px] uppercase tracking-wider", t.sub)}>
                      {pillar.subtitle}
                    </p>
                  </div>

                  {/* Expanded Badges */}
                  <div
                    className={cn(
                      "pt-3 border-t border-current/10 flex-shrink-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isExpanded
                        ? "opacity-100 max-h-48 translate-y-0"
                        : "opacity-0 max-h-0 -translate-y-2 overflow-hidden pointer-events-none"
                    )}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.skills.map((skill) => (
                        <span
                          key={skill}
                          className={cn(
                            "text-[11px] font-mono font-medium px-2 py-0.5 rounded-md border transition-all duration-200 cursor-default",
                            t.badge
                          )}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── MOBILE PHONE VIEW (< md:): Precision Segmented Showcase ── */}
          <div className="flex md:hidden flex-col gap-3 flex-1 w-full my-auto justify-center">
            
            {/* Top Segmented Tab Ribbon */}
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-zinc-100 border border-black/10 rounded-xl">
              {PILLARS.map((pillar, i) => {
                const isActive = i === activeTabIdx;

                return (
                  <button
                    key={pillar.id}
                    onClick={() => setActiveTabIdx(i)}
                    className={cn(
                      "py-1.5 px-1 rounded-lg text-center transition-all duration-300 font-mono flex flex-col items-center justify-center",
                      isActive
                        ? "bg-black text-white shadow-sm font-bold scale-[1.02]"
                        : "text-zinc-600 hover:text-black font-medium text-opacity-80"
                    )}
                  >
                    <span className={cn("text-[9px]", isActive ? "text-[#FB9C28]" : "text-zinc-400")}>
                      {pillar.number}
                    </span>
                    <span className="text-[10px] uppercase tracking-tight font-black whitespace-nowrap overflow-hidden text-ellipsis w-full">
                      {pillar.shortCode}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Hero Showcase Card */}
            <div
              className={cn(
                "rounded-2xl border p-4 sm:p-5 select-none w-full transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-2xl flex flex-col justify-between min-h-[250px]",
                activeTheme.card
              )}
            >
              {/* Card Top: Number, Focus Tag, Icon */}
              <div className="flex items-center justify-between pb-3 border-b border-current/10">
                <div className="flex items-center gap-2">
                  <span className={cn("font-mono text-xs font-bold tracking-wider", activeTheme.num)}>
                    // {activePillar.number}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-current/10 font-bold">
                    {activePillar.highlight}
                  </span>
                </div>
                <div className={cn("w-7 h-7 rounded-full border flex items-center justify-center", activeTheme.ring)}>
                  <ActiveIcon className={cn("w-3.5 h-3.5", activeTheme.icon)} />
                </div>
              </div>

              {/* Title & Subtitle */}
              <div className="py-2.5 my-auto">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <h3 className="font-black uppercase tracking-tight text-lg sm:text-xl leading-tight">
                    {activePillar.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 opacity-70 flex-shrink-0 text-[#FB9C28]" />
                </div>
                <p className={cn("font-mono text-[10px] sm:text-[11px] uppercase tracking-wider", activeTheme.sub)}>
                  {activePillar.subtitle}
                </p>
              </div>

              {/* Skill Pills */}
              <div className="pt-3 border-t border-current/10">
                <div className="flex flex-wrap gap-1.5">
                  {activePillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className={cn(
                        "text-[10px] font-mono font-medium px-2 py-0.5 rounded-md border",
                        activeTheme.badge
                      )}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Helper Subtext */}
            <div className="flex items-center justify-between px-1 text-[10px] font-mono text-black/40">
              <span>Swipe or scroll to cycle</span>
              <span>{activeTabIdx + 1} / 4</span>
            </div>
          </div>

          {/* ── Core Foundations Strip (Mobile & Desktop) ── */}
          <div className="rounded-xl sm:rounded-2xl border border-black/10 bg-zinc-50/90 backdrop-blur-md p-2.5 sm:p-3.5 flex-shrink-0 mt-2 sm:mt-3">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FB9C28]" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] font-bold text-black">
                Core Engineering Foundations
              </span>
            </div>
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {CORE_STACK.map((item) => (
                <span
                  key={item}
                  className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-white border border-black/10 rounded-md sm:rounded-lg text-[10px] sm:text-[11px] font-mono font-medium text-black hover:border-black transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
