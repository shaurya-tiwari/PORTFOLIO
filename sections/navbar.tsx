"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { GSAP_EASE, gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import { useLoading } from "@/scripts/hooks/loading-context";

// ──────────────────────────────────────────────────────────────────────────────
// Navbar — desktop & mobile centered editorial navigation with GSAP load wave.
// ──────────────────────────────────────────────────────────────────────────────

const navItems = [
  { name: "About", href: "#about", page: false },
  { name: "Skills", href: "#skills", page: false },
  { name: "Projects", href: "#projects", page: false },
  { name: "Experience", href: "#experience", page: false },
  { name: "Contact", href: "#contact", page: false },
  { name: "Artworks", href: "/artworks", page: true },
];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const { isLoading } = useLoading();

  const scrollToSection = useCallback((href: string) => {
    const element = document.querySelector(href);
    if (!element) return;
    const topOffset = 56;
    const offsetPosition =
      element.getBoundingClientRect().top + window.pageYOffset - topOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    registerGsap();
    const nav = navRef.current;
    if (!nav || isLoading) return;

    if (prefersReducedMotion()) {
      gsap.set(nav.querySelectorAll(".nav-item"), { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nav-item",
        { opacity: 0, y: -14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.055,
          delay: 0.25,
          ease: GSAP_EASE.editorial,
        }
      );
    }, nav);

    return () => ctx.revert();
  }, [isLoading]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-center px-3 py-3.5 md:px-12 md:py-[22px] pointer-events-none"
    >
      <ul className="flex items-center gap-3 sm:gap-6 md:gap-14 list-none m-0 p-0 pointer-events-auto flex-wrap justify-center">
        {navItems.map((item) => (
          <li key={item.name} className="nav-item">
            {item.page ? (
              <Link
                href={item.href}
                className="group relative inline-block py-1 text-[11px] sm:text-xs md:text-[13px] tracking-[0.01em] text-[#1a1a1a] hover:text-black active:translate-y-px transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4 rounded-sm"
              >
                {item.name}
                <span
                  aria-hidden="true"
                  className="block absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#FB9C28] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection(item.href)}
                className="group relative inline-block bg-transparent border-none cursor-pointer py-1 text-[11px] sm:text-xs md:text-[13px] tracking-[0.01em] text-[#1a1a1a] hover:text-black active:translate-y-px transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#FB9C28] focus-visible:outline-offset-4 rounded-sm"
              >
                {item.name}
                <span
                  aria-hidden="true"
                  className="block absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#FB9C28] transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                />
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
