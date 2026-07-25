"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const scrollToSection = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (!element) return;

    const topOffset = 70;

    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(href, {
        offset: -topOffset,
        duration: 1.5,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center"
      style={{
        padding: "22px 48px",
        background: "transparent",
      }}
    >
      {/* Centered nav items */}
      <ul className="flex items-center gap-20 list-none m-0 p-0">
        {navItems.map((item, i) => (
          <motion.li
            key={item.name}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 * i, ease: "easeOut" }}
          >
            <button
              onClick={() => scrollToSection(item.href)}
              style={{
                fontSize: "13px",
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
              className="group"
            >
              {item.name}
              {/* underline on hover */}
              <span
                style={{
                  display: "block",
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "0%",
                  height: "1px",
                  background: "#1a1a1a",
                  transition: "width 0.25s ease",
                }}
                className="group-hover:!w-full"
              />
            </button>
          </motion.li>
        ))}
      </ul>

    </motion.nav>
  );
}
