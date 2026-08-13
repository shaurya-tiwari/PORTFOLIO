"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ArrowUpRight, ExternalLink } from "lucide-react";

export type ShowcaseProject = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  repoUrl: string;
  presentationUrl?: string;
};

interface ProjectsShowcaseProps {
  projects: ShowcaseProject[];
  defaultIndex?: number;
}

export function ProjectsShowcase({ projects, defaultIndex = 0 }: ProjectsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const activeIndexRef = useRef(defaultIndex);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  // Lock to suppress observer while programmatic scroll is running
  const isProgrammaticScroll = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep ref in sync with state so observer closure is always fresh
  useEffect(() => { activeIndexRef.current = activeIndex; }, [activeIndex]);

  // Only called on explicit click — scroll the right panel to center the item
  const scrollToItem = useCallback((index: number) => {
    const container = scrollContainerRef.current;
    const item = itemRefs.current[index];
    if (!container || !item) return;
    isProgrammaticScroll.current = true;
    if (lockTimer.current) clearTimeout(lockTimer.current);
    const containerRect = container.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const scrollTop =
      container.scrollTop +
      (itemRect.top - containerRect.top) -
      (containerRect.height / 2 - itemRect.height / 2);
    container.scrollTo({ top: scrollTop, behavior: "smooth" });
    lockTimer.current = setTimeout(() => { isProgrammaticScroll.current = false; }, 700);
  }, []);

  // Explicit click: update state AND scroll
  const handleClickProject = useCallback((index: number) => {
    setActiveIndex(index);
    activeIndexRef.current = index;
    scrollToItem(index);
  }, [scrollToItem]);

  // Initial scroll on mount
  useEffect(() => {
    const timer = setTimeout(() => scrollToItem(defaultIndex), 150);
    return () => clearTimeout(timer);
  }, [defaultIndex, scrollToItem]);

  // Scroll-driven detection: check which item is closest to the center
  const handleScroll = useCallback(() => {
    if (isProgrammaticScroll.current) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.top + containerRect.height / 2;

    let closestIndex = -1;
    let minDistance = Infinity;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.top + rect.height / 2;
      const distance = Math.abs(containerCenter - itemCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    // Fallback: if scrolled to the absolute bottom, always activate the last item
    const isAtBottom = Math.ceil(container.scrollTop + container.clientHeight) >= container.scrollHeight - 5;
    if (isAtBottom) {
      closestIndex = itemRefs.current.length - 1;
    }

    if (closestIndex !== -1 && closestIndex !== activeIndexRef.current) {
      activeIndexRef.current = closestIndex;
      setActiveIndex(closestIndex);
    }
  }, []);

  const active = projects[activeIndex];

  return (
    <div className="psc-wrapper">
      <div className="psc-frame">

        {/* ── Left panel ── */}
        <div className="psc-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="psc-details"
            >
              <span className="psc-badge">
                {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <h3 className="psc-title">{active.title}</h3>
              <p className="psc-desc">{active.description}</p>
              <div className="psc-tags">
                {active.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="psc-tag">{tag}</span>
                ))}
              </div>
              <div className="psc-links">
                <Link href={active.repoUrl} target="_blank" rel="noopener noreferrer" className="psc-btn psc-btn--ghost">
                  <Github className="w-3.5 h-3.5" /><span>GitHub</span>
                </Link>
                <Link href={active.demoUrl} target="_blank" rel="noopener noreferrer" className="psc-btn psc-btn--primary">
                  <ArrowUpRight className="w-3.5 h-3.5" /><span>Live</span>
                </Link>
                {active.presentationUrl && (
                  <Link href={active.presentationUrl} target="_blank" rel="noopener noreferrer" className="psc-btn psc-btn--accent">
                    <ExternalLink className="w-3.5 h-3.5" /><span>Slides</span>
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>


        </div>

        {/* ── Right panel ── */}
        <div className="psc-right">

          <div ref={scrollContainerRef} className="psc-scroll" onScroll={handleScroll}>
            {projects.map((p, i) => (
              <div
                key={p.title}
                ref={(el) => { itemRefs.current[i] = el; }}
                onClick={() => handleClickProject(i)}
                className={`psc-img-wrap ${i === activeIndex ? "psc-img-wrap--active" : ""}`}
              >
                <div className="psc-img-inner">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 90vw, 380px"
                    className="psc-img"
                    priority={i === defaultIndex}
                  />
                  <div className={`psc-img-dim ${i === activeIndex ? "psc-img-dim--on" : ""}`} />
                  {i !== activeIndex && (
                    <div className="psc-img-footer">
                      <span>{p.title}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        /* ─── Wrapper ─── */
        .psc-wrapper {
          width: 100%;
          padding: 0;
        }

        /* ─── Frame ─── */
        .psc-frame {
          display: flex;
          width: 100%;
          height: clamp(640px, 85vh, 960px);
          background: #fafaf9;
          border-top: 1px solid rgba(0,0,0,0.10);
          border-bottom: 1px solid rgba(0,0,0,0.10);
          border-left: none;
          border-right: none;
          border-radius: 0;
          overflow: hidden;
          box-shadow: none;
        }

        /* ─── Left ─── */
        .psc-left {
          flex: 0 0 clamp(280px, 52%, 520px);
          display: flex;
          flex-direction: column;
          gap: 0;
          padding: clamp(1.8rem, 3vw, 2.8rem);
          border-right: none;
          background: #fafaf9;
          overflow: hidden;
        }

        .psc-details {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          flex: 1;
          min-height: 0;
        }

        .psc-badge {
          font-family: 'Courier New', monospace;
          font-size: clamp(0.56rem, 0.82vw, 0.68rem);
          color: rgba(0,0,0,0.28);
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .psc-title {
          font-size: clamp(1rem, 2vw, 1.6rem);
          font-weight: 800;
          color: #0d0d0d;
          letter-spacing: -0.03em;
          line-height: 1.1;
        }

        .psc-desc {
          font-size: clamp(0.65rem, 0.95vw, 0.8rem);
          color: rgba(0,0,0,0.48);
          line-height: 1.65;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .psc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.3rem;
        }

        .psc-tag {
          font-family: 'Courier New', monospace;
          font-size: clamp(0.5rem, 0.72vw, 0.62rem);
          color: rgba(0,0,0,0.4);
          background: rgba(0,0,0,0.055);
          border: 1px solid rgba(0,0,0,0.07);
          padding: 0.18rem 0.5rem;
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .psc-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          padding-top: 0.15rem;
        }

        .psc-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.32rem 0.8rem;
          border-radius: 100px;
          font-size: clamp(0.58rem, 0.8vw, 0.7rem);
          font-weight: 600;
          text-decoration: none;
          transition: all 0.18s ease;
          white-space: nowrap;
        }
        .psc-btn--ghost {
          background: rgba(0,0,0,0.06);
          color: rgba(0,0,0,0.55);
          border: 1px solid rgba(0,0,0,0.08);
        }
        .psc-btn--ghost:hover { background: #111; color: #fff; }

        .psc-btn--primary {
          background: #FB9C28;
          color: #fff;
          box-shadow: 0 3px 10px rgba(251,156,40,0.28);
        }
        .psc-btn--primary:hover { background: #111; box-shadow: none; }

        .psc-btn--accent {
          background: rgba(99,102,241,0.1);
          color: #6366f1;
          border: 1px solid rgba(99,102,241,0.14);
        }
        .psc-btn--accent:hover { background: #6366f1; color: #fff; }



        /* ─── Right (scroll strip) — 3 visible at once ─── */
        .psc-right {
          flex: 1;
          position: relative;
          overflow: hidden;
          background: transparent;
        }

        .psc-scroll {
          position: absolute;
          inset: 0;
          overflow-y: scroll;
          padding: 35vh 0.6rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          align-items: center;
          /* Firefox support */
          scrollbar-width: thin;
          scrollbar-color: #000000 rgba(0,0,0,0.02);
        }
        
        /* ─── Custom Scrollbar for Right Panel ─── */
        .psc-scroll::-webkit-scrollbar {
          display: block; /* Override global hidden scrollbar */
          width: 8px;
        }
        .psc-scroll::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.02);
        }
        .psc-scroll::-webkit-scrollbar-thumb {
          background: #000000;
          border-radius: 10px;
        }
        .psc-scroll::-webkit-scrollbar-thumb:hover {
          background: #222222;
        }



        /* ─── Image tiles ─── */
        .psc-img-wrap {
          position: relative;
          flex-shrink: 0;
          width: 75%;
          aspect-ratio: 16 / 10;
          height: auto;
          border-radius: 0.55rem;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(0,0,0,0.07);
          transition: border-color 0.25s ease,
                      width 0.35s ease,
                      aspect-ratio 0.35s ease,
                      transform 0.35s ease,
                      box-shadow 0.35s ease;
        }
        .psc-img-wrap:hover {
          border-color: rgba(0,0,0,0.14);
        }
        .psc-img-wrap--active {
          width: 82%;
          aspect-ratio: 1.75;
          border-color: rgba(0,0,0,0.10);
          box-shadow: 0 25px 60px rgba(0,0,0,0.45);
          transform: translateY(-4px);
        }

        .psc-img-inner {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .psc-img {
          object-fit: cover;
          transition: transform 0.55s ease;
        }
        .psc-img-wrap:hover .psc-img { transform: scale(1.04); }
        .psc-img-wrap--active .psc-img { transform: none; }

        .psc-img-dim {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.38);
          transition: background 0.3s ease;
        }
        .psc-img-dim--on { background: rgba(0,0,0,0.08); }

        .psc-img-footer {
          position: absolute;
          bottom: 0.7rem;
          left: 0.8rem;
          right: 0.8rem;
        }
        .psc-img-footer span {
          font-size: clamp(0.62rem, 0.95vw, 0.78rem);
          font-weight: 700;
          color: rgba(255,255,255,0.92);
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: block;
          text-shadow: 0 1px 6px rgba(0,0,0,0.55);
        }


        /* ─── Responsive ─── */
        @media (max-width: 640px) {
          .psc-frame {
            height: clamp(240px, 35vh, 300px);
          }
          .psc-left {
            flex: 0 0 50%;
            padding: 1rem 0.6rem;
            gap: 0.4rem;
          }
          .psc-right {
            flex: 1;
          }
          .psc-details { gap: 0.4rem; }
          .psc-title { font-size: 1rem; }
          .psc-desc { 
            font-size: 0.65rem; 
            line-height: 1.4; 
            -webkit-line-clamp: 4; 
          }
          .psc-tags { gap: 0.2rem; }
          .psc-tag { 
            font-size: 0.48rem; 
            padding: 0.15rem 0.35rem; 
          }
          .psc-links { gap: 0.3rem; }
          .psc-btn { 
            font-size: 0.55rem; 
            padding: 0.25rem 0.5rem; 
          }
          .psc-scroll { padding: 25vh 0.4rem; gap: 0.3rem; }
          .psc-img-wrap { width: 75%; }
          .psc-img-wrap--active {
            width: 88%;
            aspect-ratio: 1.88;
            box-shadow: 0 12px 25px rgba(0,0,0,0.3);
            transform: translateY(-2px);
          }
          .psc-img-footer span { font-size: 0.55rem; }
        }
      `}</style>
    </div>
  );
}
