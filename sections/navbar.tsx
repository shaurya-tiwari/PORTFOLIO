"use client";

import { useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { name: "About", href: "#about", page: false },
  { name: "Skills", href: "#skills", page: false },
  { name: "Experience", href: "#experience", page: false },
  { name: "Projects", href: "#projects", page: false },
  { name: "Contact", href: "#contact", page: false },
  { name: "Artworks", href: "/artworks", page: true },
];

export function Navbar() {
  const scrollToSection = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (!element) return;

    const topOffset = 70;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - topOffset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-center px-4 py-0 h-10 md:h-auto md:px-12 md:py-[22px] pointer-events-none"
      style={{}}
    >
      {/* Centered nav items — tighter on mobile */}
      <ul className="flex items-center gap-4 md:gap-14 list-none m-0 p-0 pointer-events-auto">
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
                className="group text-[11px] md:text-[13px]"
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
                className="group text-[11px] md:text-[13px]"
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
  );
}
