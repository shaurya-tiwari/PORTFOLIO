"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// ──────────────────────────────────────────────────────────────────────────────
// Navbar — desktop centered links + full-screen mobile drawer.
// The mobile drawer matches the portfolio's dark/editorial aesthetic.
// ──────────────────────────────────────────────────────────────────────────────

const navItems = [
  { name: "About",      href: "#about",      page: false },
  { name: "Skills",     href: "#skills",     page: false },
  { name: "Experience", href: "#experience", page: false },
  { name: "Projects",   href: "#projects",   page: false },
  { name: "Contact",    href: "#contact",    page: false },
  { name: "Artworks",   href: "/artworks",   page: true  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = useCallback(
    (href: string, closeMobile = false) => {
      if (closeMobile) setMobileOpen(false);

      // Slight delay so the drawer can close first
      const delay = closeMobile ? 280 : 0;
      setTimeout(() => {
        const element = document.querySelector(href);
        if (!element) return;
        const topOffset = 70;
        const offsetPosition =
          element.getBoundingClientRect().top + window.pageYOffset - topOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }, delay);
    },
    []
  );

  return (
    <>
      {/* ── Desktop / top bar ─────────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 z-50 flex items-center justify-center px-4 py-0 h-10 md:h-auto md:px-12 md:py-[22px] pointer-events-none"
      >
        {/* Desktop links — centered, hidden on mobile */}
        <ul className="hidden md:flex items-center gap-14 list-none m-0 p-0 pointer-events-auto">
          {navItems.map((item, i) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 * i, ease: "easeOut" }}
            >
              {item.page ? (
                <Link
                  href={item.href}
                  className="group text-[13px]"
                  style={{
                    letterSpacing: "0.01em",
                    color: "#1a1a1a",
                    fontWeight: 400,
                    textDecoration: "none",
                    padding: "4px 0",
                    position: "relative",
                    display: "inline-block",
                  }}
                >
                  {item.name}
                  <span
                    style={{
                      display: "block",
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "0%",
                      height: "1px",
                      background: "rgb(251, 153, 34)",
                      transition: "width 0.25s ease",
                    }}
                    className="group-hover:!w-full"
                  />
                </Link>
              ) : (
                <button
                  onClick={() => scrollToSection(item.href)}
                  className="group text-[13px]"
                  style={{
                    letterSpacing: "0.01em",
                    color: "#1a1a1a",
                    fontWeight: 400,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "4px 0",
                    position: "relative",
                    transition: "opacity 0.2s",
                  }}
                >
                  {item.name}
                  <span
                    style={{
                      display: "block",
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "0%",
                      height: "1px",
                      background: "rgb(251, 153, 34)",
                      transition: "width 0.25s ease",
                    }}
                    className="group-hover:!w-full"
                  />
                </button>
              )}
            </motion.li>
          ))}
        </ul>

        {/* Mobile hamburger — visible only on mobile, absolute right */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden absolute right-4 top-1/2 -translate-y-1/2 pointer-events-auto flex flex-col gap-[5px] justify-center p-2"
        >
          <span className="block w-5 h-[1.5px] bg-black rounded-full" />
          <span className="block w-5 h-[1.5px] bg-black rounded-full" />
          <span className="block w-3.5 h-[1.5px] bg-black rounded-full" />
        </motion.button>
      </motion.nav>

      {/* ── Mobile full-screen drawer ──────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-black z-[9999] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* ── Header bar ── */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
              <span
                className="font-mono text-white/30 uppercase tracking-[0.3em]"
                style={{ fontSize: "0.6rem" }}
              >
                SHAURYA TIWARI
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <line x1="1" y1="1" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="17" y1="1" x2="1" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* ── Nav items ── */}
            <nav className="flex-1 flex flex-col justify-center px-6 overflow-y-auto">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.05 + i * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-b border-white/[0.06]"
                >
                  {item.page ? (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center justify-between py-5 w-full"
                    >
                      <span
                        className="font-mono text-white/20 tracking-widest"
                        style={{ fontSize: "0.55rem" }}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className="font-black uppercase tracking-tight text-white group-hover:text-[#FB9C28] transition-colors duration-200"
                        style={{ fontSize: "clamp(1.8rem, 7vw, 2.4rem)" }}
                      >
                        {item.name}
                      </span>
                      <span className="text-white/20 text-base">↗</span>
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href, true)}
                      className="group flex items-center justify-between py-5 w-full text-left"
                    >
                      <span
                        className="font-mono text-white/20 tracking-widest"
                        style={{ fontSize: "0.55rem" }}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className="font-black uppercase tracking-tight text-white group-hover:text-[#FB9C28] transition-colors duration-200"
                        style={{ fontSize: "clamp(1.8rem, 7vw, 2.4rem)" }}
                      >
                        {item.name}
                      </span>
                      <span className="text-white/20 text-base opacity-0">↗</span>
                    </button>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* ── Footer strip ── */}
            <div className="px-6 py-5 border-t border-white/[0.07]">
              <p
                className="font-mono text-white/20 uppercase tracking-[0.25em]"
                style={{ fontSize: "0.5rem" }}
              >
                © {new Date().getFullYear()} — Noida, IN
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
