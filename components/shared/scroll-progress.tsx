"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const bar = barRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      let isShown = false;
      bar.style.opacity = "0";
      gsap.set(bar, { scaleX: 0 });

      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: prefersReducedMotion() ? true : 0.2,
          onUpdate: (self) => {
            const shouldShow = self.scroll() > 80;
            if (shouldShow !== isShown && barRef.current) {
              isShown = shouldShow;
              barRef.current.style.opacity = shouldShow ? "1" : "0";
            }
          },
        },
      });
    }, bar);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#FB9C28] origin-left z-50 pointer-events-none"
    />
  );
}
