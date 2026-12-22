"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export function registerGsap() {
  if (typeof window === "undefined") return;
  if (!isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    // Prevent URL address bar show/hide on mobile browsers from triggering mid-scroll jumps
    ScrollTrigger.config({ ignoreMobileResize: true });
    isRegistered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scroll cleanly to an in-page section anchor:
 * - On desktop horizontal gallery mode, translates panel offset into exact vertical scrollY.
 * - On mobile / normal vertical pages, scrolls vertically to the target element.
 */
export function scrollToSection(href: string) {
  if (typeof window === "undefined" || !href.startsWith("#")) return;
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";

  if (href === "#hero" || href === "#top") {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const element = document.querySelector<HTMLElement>(href);
  if (!element) return;

  registerGsap();
  const st = ScrollTrigger.getById("horizontal-gallery");
  if (st) {
    const panel = element.closest<HTMLElement>("[data-h-panel]");
    const track = st.trigger?.querySelector<HTMLElement>("[data-h-track]");
    if (panel && track) {
      const maxX = Math.max(1, track.scrollWidth - window.innerWidth);
      const ratio = Math.min(1, Math.max(0, panel.offsetLeft / maxX));
      const targetScroll = st.start + ratio * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior });
      return;
    }
  }

  const topOffset = 56;
  const offsetPosition =
    element.getBoundingClientRect().top + window.pageYOffset - topOffset;
  window.scrollTo({ top: Math.max(0, offsetPosition), behavior });
}

export const GSAP_EASE = {
  editorial: "power4.out",
  sweep: "expo.out",
  settle: "power3.out",
  soft: "power2.inOut",
} as const;

export { gsap, ScrollTrigger };
