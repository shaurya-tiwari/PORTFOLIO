"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import type { Project } from "@/components/ProjectRow";

interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

export function ProjectCard({ project: p, index: i, className = "" }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
      className={`group relative overflow-hidden rounded-[1rem] bg-[#f8f8f8] border border-black/[0.08] flex flex-col hover:border-black/20 transition-colors duration-300 ${className}`}
    >
      {/* ── Image Section (Top) ─────────────────────────────────── */}
      <div className="relative w-full flex-1 min-h-[120px] sm:min-h-[160px] overflow-hidden bg-black/5">
        <Image
          src={p.image}
          alt={p.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          priority={i < 2}
        />
      </div>

      {/* ── Content Section (Bottom) ──────────────────────────────────────────── */}
      <div className="relative z-10 p-3 sm:p-5 flex flex-col bg-[#f8f8f8] shrink-0 border-t border-black/5">
        {/* Tags */}
        <div className="flex flex-wrap gap-1 justify-end mb-2 sm:mb-3">
          {p.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="font-mono uppercase tracking-wider text-[7px] sm:text-[9px] md:text-[10px] text-black/50 bg-black/5 px-1.5 py-0.5 rounded border border-black/5"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-bold text-xs sm:text-base md:text-xl text-black mb-1 tracking-tight leading-tight line-clamp-1">
          {p.title}
        </h3>

        <p className="text-black/50 text-[9px] sm:text-[11px] md:text-sm leading-relaxed line-clamp-2">
          {p.description}
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-black/5">
          <Link
            href={p.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-[#FB9C28]/10 text-[#FB9C28] hover:bg-[#FB9C28] hover:text-white transition-colors text-[9px] sm:text-xs font-semibold"
          >
            <Github className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
            <span>GitHub</span>
          </Link>
          <Link
            href={p.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-[#FB9C28] text-white hover:bg-black transition-colors shadow-sm shadow-[#FB9C28]/20 text-[9px] sm:text-xs font-semibold"
          >
            <ArrowUpRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
            <span>Live</span>
          </Link>
          {p.presentationUrl && (
            <Link
              href={p.presentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20 text-[9px] sm:text-xs font-semibold"
            >
              <span>Presentation Slides</span>
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
