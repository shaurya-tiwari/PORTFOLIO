"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// ──────────────────────────────────────────────────────────────────────────────
// ProjectRow — extracted as its own client component so it owns the hover
// state, keeping page.tsx free of unnecessary useState at the page level.
// ──────────────────────────────────────────────────────────────────────────────

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  repoUrl: string;
  presentationUrl?: string;
};

export function ProjectRow({ project: p, index: i }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: i * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMousePos({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
        setHovered(true);
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMousePos({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
      }}
      onTouchEnd={() => {
        setTimeout(() => setHovered(false), 1200);
      }}
      className="relative cursor-default border-b border-white/[0.06] transition-colors duration-200"
    >
      {/* Floating hover image */}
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

      {/* 5-column editorial grid */}
      <div
        className="grid items-center"
        style={{
          gridTemplateColumns:
            "clamp(1.2rem, 2.2vw, 2.5rem) clamp(5rem, 18vw, 14rem) clamp(0.6rem, 1.8vw, 2rem) 1fr clamp(4.2rem, 9vw, 6.8rem)",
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
        <div
          className="flex justify-end items-center"
          style={{ gap: "clamp(0.35rem, 0.8vw, 0.75rem)" }}
        >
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
  );
}
