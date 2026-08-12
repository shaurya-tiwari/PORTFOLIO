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
      {/* ── Navbar ─────────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 z-50 flex items-center justify-center px-2 py-3 md:px-12 md:py-[22px] pointer-events-none"
      >
        {/* Links — centered, visible on all screens */}
        <ul className="flex items-center gap-3 sm:gap-6 md:gap-14 list-none m-0 p-0 pointer-events-auto flex-wrap justify-center">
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
                  className="group text-[10px] sm:text-[11px] md:text-[13px]"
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
                  className="group text-[10px] sm:text-[11px] md:text-[13px]"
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
      </motion.nav>
    </>
  );
}
