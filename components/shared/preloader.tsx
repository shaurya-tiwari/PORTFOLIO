"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { prefersReducedMotion, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useLoading } from "@/scripts/hooks/loading-context";

const NEXT_IMAGE_WIDTHS = [256, 384, 640, 750, 828, 1080, 1200, 1920] as const;
const MAX_PRELOAD_WAIT_MS = 4500;
const MIN_DISPLAY_MS = 550;

const STATIC_PORTFOLIO_ASSETS = [
  { src: "/heroshauryaimage.png", targetCssWidth: (vw: number) => (vw < 768 ? vw * 1.6 : Math.min(vw * 0.75, 1100)) },
  { src: "/creator-illustration.webp", targetCssWidth: (vw: number) => (vw < 768 ? 140 : 220) },
  { src: "/detective-ai-ss.png", targetCssWidth: (vw: number) => (vw < 768 ? vw * 0.62 : 440) },
  { src: "/project1.webp", targetCssWidth: (vw: number) => (vw < 768 ? vw * 0.62 : 440) },
  { src: "/pr1.webp", targetCssWidth: (vw: number) => (vw < 768 ? vw * 0.62 : 440) },
  { src: "/ridesheild.webp", targetCssWidth: (vw: number) => (vw < 768 ? vw * 0.62 : 440) },
  { src: "/tube.webp", targetCssWidth: (vw: number) => (vw < 768 ? vw * 0.62 : 440) },
] as const;

function pickNextImageWidth(targetPx: number): number {
  for (let i = 0; i < NEXT_IMAGE_WIDTHS.length; i++) {
    if (NEXT_IMAGE_WIDTHS[i] >= targetPx) return NEXT_IMAGE_WIDTHS[i];
  }
  return NEXT_IMAGE_WIDTHS[NEXT_IMAGE_WIDTHS.length - 1];
}

function getNextOptimizedUrl(src: string, targetCssPx: number): string {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = pickNextImageWidth(targetCssPx * dpr);
  return `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
}

function preloadAndDecodeImage(url: string, timeoutMs = 3200): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };

    const timer = window.setTimeout(finish, timeoutMs);
    const img = new window.Image();
    img.decoding = "async";

    const handleLoaded = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => undefined).finally(finish);
      } else {
        finish();
      }
    };

    img.addEventListener("load", handleLoaded, { once: true });
    img.addEventListener("error", finish, { once: true });
    img.src = url;

    if (img.complete && img.naturalWidth > 0) {
      handleLoaded();
    }
  });
}

function waitForExistingImg(img: HTMLImageElement, timeoutMs = 3200): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };

    const timer = window.setTimeout(finish, timeoutMs);
    const decodeAndDone = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => undefined).finally(finish);
      } else {
        finish();
      }
    };

    if (img.complete) {
      if (img.naturalWidth > 0) {
        decodeAndDone();
      } else {
        finish();
      }
      return;
    }

    img.addEventListener("load", decodeAndDone, { once: true });
    img.addEventListener("error", finish, { once: true });
  });
}

export const Preloader = () => {
  const router = useRouter();
  const { isLoading, setIsLoading, isEntryComplete, setIsEntryComplete } = useLoading();
  const isLoadingRef = useRef(isLoading);
  isLoadingRef.current = isLoading;
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Loading Fonts & Assets");

  // Clear stale chunk-reload lock after initial route survives mount cleanly
  useEffect(() => {
    const clearLockTimer = window.setTimeout(() => {
      try {
        sessionStorage.removeItem("__chunk_reload");
      } catch {
        // Ignore private browsing restrictions
      }
    }, 1200);
    return () => window.clearTimeout(clearLockTimer);
  }, []);

  // If browser restores a previously dismissed page from BFCache, ensure UI & triggers stay active
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setIsLoading(false);
      setIsEntryComplete(true);
      registerGsap();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [setIsLoading, setIsEntryComplete]);

  // Trigger entry-complete reveal animations once curtain exit completes
  useEffect(() => {
    if (isLoading || isEntryComplete) return;
    const completeDelay = prefersReducedMotion() ? 120 : 780;
    const timer = window.setTimeout(() => {
      setIsEntryComplete(true);
      registerGsap();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, completeDelay);
    return () => window.clearTimeout(timer);
  }, [isLoading, isEntryComplete, setIsEntryComplete]);

  useEffect(() => {
    if (!isLoadingRef.current) return;
    let cancelled = false;
    const reduceMotion = prefersReducedMotion();
    const minHoldMs = reduceMotion ? 180 : MIN_DISPLAY_MS;
    const startTime = performance.now();

    const timers: number[] = [];
    let rafId = 0;
    let loadHandler: (() => void) | null = null;

    let targetProgress = 14;
    let displayProgress = 0;
    let lastShownInt = 0;
    let readyToExit = false;
    let exitScheduled = false;

    // Build weighted real asset/readiness tasks (sum = 86, added on top of base 14%)
    let completedWeight = 0;
    const totalTasksWeight = 86;

    const addCompleted = (weight: number, nextLabel?: string) => {
      if (cancelled) return;
      completedWeight = Math.min(totalTasksWeight, completedWeight + weight);
      targetProgress = Math.min(99, 14 + completedWeight);
      if (nextLabel) setStatusText(nextLabel);
    };

    // 1. Prefetch core routes immediately so Home <-> Artworks navigation is instantaneous
    try {
      router.prefetch("/");
      router.prefetch("/artworks");
      router.prefetch("/articles");
    } catch {
      // Non-fatal if router prefetch is unavailable
    }

    // 2. Track DOM readiness & window load
    const domReadyPromise = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      loadHandler = () => resolve();
      window.addEventListener("load", loadHandler, { once: true });
      timers.push(window.setTimeout(resolve, 3500));
    }).then(() => addCompleted(14));

    // 3. Track Google / editorial web fonts readiness
    const fontsReadyPromise = (
      document.fonts?.ready
        ? Promise.race([
            document.fonts.ready.then(() => undefined),
            new Promise<void>((resolve) => {
              timers.push(window.setTimeout(resolve, 2500));
            }),
          ])
        : Promise.resolve()
    )
      .catch(() => undefined)
      .then(() => addCompleted(14, "Warming Portfolio"));

    // 4. Track eager mounted DOM images + preload critical portfolio images
    const vw = window.innerWidth || 1280;
    const eagerDomImages = Array.from(document.images).filter(
      (img) => img.loading !== "lazy" && Boolean(img.currentSrc || img.src)
    );
    const assetUrls = STATIC_PORTFOLIO_ASSETS.map((item) =>
      getNextOptimizedUrl(item.src, item.targetCssWidth(vw))
    );

    const imageTaskCount = eagerDomImages.length + assetUrls.length;
    const perImageWeight = imageTaskCount > 0 ? 58 / imageTaskCount : 58;

    const imagePromises: Promise<void>[] = [
      ...eagerDomImages.map((img) =>
        waitForExistingImg(img).then(() => addCompleted(perImageWeight))
      ),
      ...assetUrls.map((url) =>
        preloadAndDecodeImage(url).then(() => addCompleted(perImageWeight))
      ),
    ];

    if (imageTaskCount === 0) {
      addCompleted(58);
    }

    const markReady = () => {
      if (cancelled || readyToExit) return;
      readyToExit = true;
      targetProgress = 100;
      setStatusText("Ready");
    };

    const maxWaitTimer = window.setTimeout(markReady, MAX_PRELOAD_WAIT_MS);
    timers.push(maxWaitTimer);

    Promise.allSettled([domReadyPromise, fontsReadyPromise, ...imagePromises]).then(
      markReady
    );

    const tick = (now: number) => {
      if (cancelled) return;

      const elapsed = now - startTime;
      const lerp = readyToExit ? 0.24 : 0.12;
      displayProgress += (targetProgress - displayProgress) * lerp;

      // Prevent jittering at 99 while waiting for final exit floor
      const capped = readyToExit
        ? displayProgress
        : Math.min(99, displayProgress);
      const rounded = Math.round(capped);

      if (rounded !== lastShownInt) {
        lastShownInt = rounded;
        setProgress(rounded);
      }

      if (readyToExit && elapsed >= minHoldMs && displayProgress >= 99.3) {
        if (!exitScheduled) {
          exitScheduled = true;
          setProgress(100);
          registerGsap();

          const hideDelay = reduceMotion ? 60 : 160;
          timers.push(
            window.setTimeout(() => {
              if (cancelled) return;
              setIsLoading(false);
              requestAnimationFrame(() => ScrollTrigger.refresh());
            }, hideDelay)
          );
        }
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (loadHandler) window.removeEventListener("load", loadHandler);
      for (let i = 0; i < timers.length; i++) {
        window.clearTimeout(timers[i]);
      }
    };
  }, [router, setIsLoading]);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio ${progress}%`}
          initial={{ y: 0 }}
          exit={{
            y: "-100vh",
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
              delay: 0.08,
            },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <div className="relative flex flex-col items-center z-10">
            <motion.div
              className="text-[12vw] md:text-[8vw] font-bold tracking-tighter leading-none italic tabular-nums"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            >
              {progress}%
            </motion.div>

            <div className="w-[40vw] h-px bg-black/10 mt-4 overflow-hidden relative">
              <motion.div
                className="absolute inset-0 bg-black"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ type: "spring", damping: 22, stiffness: 220 }}
                style={{ transformOrigin: "left" }}
              />
            </div>

            <motion.p
              className="mt-8 mono-label tracking-widest text-[10px] uppercase opacity-40"
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {statusText}
            </motion.p>
          </div>

          {/* Shutter Reveal SVG */}
          <svg
            aria-hidden="true"
            className="absolute top-0 left-0 w-full h-[calc(100vh+600px)] pointer-events-none overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <motion.path
              className="fill-background"
              initial={{ d: "M0 0 L100 0 L100 100 L0 100 Z" }}
              exit={{
                d: "M0 0 L100 0 L100 66 Q50 100 0 66 Z",
                transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
              }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
