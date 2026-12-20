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

export const GSAP_EASE = {
  editorial: "power4.out",
  sweep: "expo.out",
  settle: "power3.out",
  soft: "power2.inOut",
} as const;

export { gsap, ScrollTrigger };
