import type { Metadata } from "next";
import ArticlesClient from "./ArticlesClient";

const BASE_URL = "https://shauryatiwari.is-a.dev";

export const metadata: Metadata = {
  title: "Articles & Essays",
  description:
    "Articles and essays by Shaurya Tiwari — observations on psychology research, AI systems, human physiology, and art.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "Articles & Essays — Shaurya Tiwari",
    description:
      "Essays and articles by Shaurya Tiwari exploring how AI, psychology, physiology, and art connect.",
    url: `${BASE_URL}/articles`,
    images: [
      {
        url: "/shaurya-tiwari-og.jpg",
        width: 1200,
        height: 630,
        alt: "Articles & Essays by Shaurya Tiwari",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Articles & Essays — Shaurya Tiwari",
    description:
      "Essays and articles by Shaurya Tiwari exploring how AI, psychology, physiology, and art connect.",
    images: ["/shaurya-tiwari-og.jpg"],
  },
};

export default function ArticlesPage() {
  return <ArticlesClient />;
}
