import type { Metadata } from "next";
import HomeClient from "./HomeClient";

const BASE_URL = "https://shauryatiwari.is-a.dev";

export const metadata: Metadata = {
  title: "Shaurya Tiwari — AI & Machine Learning Engineer, Noida",
  description:
    "Shaurya Tiwari — AI & Machine Learning (AI/ML), GenAI Engineer and Full-Stack Developer in Noida, Delhi NCR. Computer vision, RAG & graphite artworks.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Shaurya Tiwari — AI & Machine Learning, GenAI & Full-Stack Engineer",
    description:
      "AI & Machine Learning Engineer (AI/ML), GenAI Engineer and Full-Stack Developer from Noida, Delhi NCR. Computer vision, RAG workflows, production web products & sketches.",
    url: BASE_URL,
    images: [
      {
        url: "/shaurya-tiwari-og.jpg",
        width: 1200,
        height: 630,
        alt: "Shaurya Tiwari - AI & Machine Learning Engineer and Full-Stack Developer Portfolio",
      },
    ],
    type: "website",
  },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${BASE_URL}/#profilepage`,
  url: BASE_URL,
  name: "Shaurya Tiwari — AI & Machine Learning, GenAI & Full-Stack Engineer",
  dateModified: "2026-12-27",
  isPartOf: {
    "@id": `${BASE_URL}/#website`,
  },
  mainEntity: {
    "@id": `${BASE_URL}/#shaurya-tiwari`,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <HomeClient />
    </>
  );
}
