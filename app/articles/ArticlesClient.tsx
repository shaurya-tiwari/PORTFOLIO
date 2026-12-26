"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Linkedin } from "lucide-react";
import { Cursor } from "@/components/shared/cursor";

interface Article {
  id: string;
  title: string;
  link: string;
}

const ARTICLES: Article[] = [
  {
    id: "1",
    title: "How Your Brain Actually Finds Clarity",
    link: "https://www.linkedin.com/pulse/how-your-brain-actually-finds-clarity-shaurya-tiwari-86whc/",
  },
];

export default function ArticlesClient() {
  return (
    <div
      className="bg-white text-black min-h-[100svh] relative selection:bg-[#f78a06] selection:text-white"
      style={{ overflowX: "clip" }}
    >
      <Cursor />

      {/* ── Navbar Area (Simplified Back Button) ── */}
      <nav
        aria-label="Articles navigation"
        className="fixed top-0 left-0 w-full p-6 md:p-10 z-50 pointer-events-none"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-black hover:text-[#f78a06] transition-colors pointer-events-auto font-medium"
        >
          <ArrowLeft size={20} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </nav>

      {/* ── Main Content ── */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Articles <span className="text-[#f78a06]">.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
            Just my articles and observations from reading psychology research—exploring how AI, human physiology, and art actually connect.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {ARTICLES.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={article.link}
                target={article.link.startsWith("http") ? "_blank" : "_self"}
                rel={article.link.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group block h-full p-8 rounded-2xl border border-gray-200/60 bg-white hover:border-[#f78a06]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300"
              >
                {/* Meta */}
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gray-400 mb-4">
                  <Linkedin size={14} className="text-[#0a66c2]" aria-hidden="true" />
                  <span>Published on LinkedIn</span>
                </div>

                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-bold group-hover:text-[#f78a06] transition-colors leading-snug">
                  {article.title}
                </h2>

                {/* Action Indicator */}
                <div className="mt-8 flex items-center justify-between pt-6 border-t border-gray-100">
                  <span className="text-sm font-medium text-gray-500 group-hover:text-black transition-colors">
                    Read Article
                  </span>
                  <ExternalLink
                    size={18}
                    aria-hidden="true"
                    className="text-gray-400 group-hover:text-[#f78a06] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
