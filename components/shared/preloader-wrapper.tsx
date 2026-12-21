"use client";

import { Preloader } from "@/components/shared/preloader";

// Render page children directly so SSR HTML and priority assets load at byte 0
// without blocking the entire app behind a dynamic { ssr: false } boundary.
export const PreloaderWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Preloader />
      {children}
    </>
  );
};
