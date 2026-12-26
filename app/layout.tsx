import type { Metadata } from 'next';
import "@/styles/globals.css";
import { PreloaderWrapper } from '@/components/shared/preloader-wrapper';
import { LoadingProvider } from '@/scripts/hooks/loading-context';
import {
  Plus_Jakarta_Sans,
  Newsreader,
  Hanken_Grotesk,
  JetBrains_Mono,
} from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
  variable: '--font-plus-jakarta',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-editorial',
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans-body',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono-code',
});

const BASE_URL = 'https://shauryatiwari.is-a.dev';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    // 54 chars — under Google's ~60 char limit
    default: 'Shaurya Tiwari — AI & Machine Learning Engineer, Noida',
    template: '%s | Shaurya Tiwari',
  },

  // 154 chars — under Google's ~155 char limit
  description:
    'Shaurya Tiwari — AI & Machine Learning (AI/ML), GenAI Engineer and Full-Stack Developer in Noida, Delhi NCR. Computer vision, RAG & graphite artworks.',

  authors: [
    { name: 'Shaurya Tiwari', url: BASE_URL },
  ],
  creator: 'Shaurya Tiwari',
  publisher: 'Shaurya Tiwari',

  // ✅ Tells Google to index and follow all links
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ✅ Open Graph — how it looks when shared on LinkedIn / WhatsApp / FB
  openGraph: {
    title: 'Shaurya Tiwari — AI & Machine Learning, GenAI & Full-Stack Engineer',
    description:
      'AI & Machine Learning Engineer (AI/ML), GenAI Engineer and Full-Stack Developer from Noida, Delhi NCR. Computer vision, RAG workflows, production web products & sketches.',
    url: BASE_URL,
    siteName: 'Shaurya Tiwari Portfolio',
    images: [
      {
        url: '/shaurya-tiwari-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Shaurya Tiwari - AI & Machine Learning Engineer and Full-Stack Developer Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  // ✅ Twitter / X Card — how it looks when shared on X/Twitter
  twitter: {
    card: 'summary_large_image',
    title: 'Shaurya Tiwari — AI & Machine Learning, GenAI & Full-Stack Engineer',
    description:
      'AI & Machine Learning Engineer, GenAI Engineer and Full-Stack Developer from Noida, Delhi NCR. Computer vision, RAG pipelines & scalable full-stack apps.',
    creator: '@Shauryatiwari77',
    images: ['/shaurya-tiwari-og.jpg'],
  },

  // ✅ Google Search Console verification (canonical is defined per-page)
  verification: {
    google: [
      '7wC7v_aymQwn-9NI0870Hby2yDrGfYT04vy3b_leO2U',
      '_WsDpVy0BifMHZxGgf_p5cOv3jUtfdcD_B4mCh1jLMc',
    ],
  },
};

// ✅ JSON-LD Structured Data — helps Google understand who you are
// This makes your name appear in a Knowledge Panel on search results
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${BASE_URL}/#shaurya-tiwari`,
  name: 'Shaurya Tiwari',
  url: BASE_URL,
  email: 'shauryatiwari120@gmail.com',
  jobTitle: 'AI & Machine Learning Engineer | GenAI & Full-Stack Engineer',
  description:
    'AI & Machine Learning (AI/ML), GenAI Engineer and Full-Stack Developer in Noida, Delhi NCR, India. Builds YOLOv8/DeepSORT computer vision pipelines, FAISS/LangChain RAG systems, real-time Socket.io apps, and graphite artworks.',
  image: `${BASE_URL}/shaurya-tiwari.png`,
  sameAs: [
    'https://github.com/shaurya-tiwari',
    'https://www.linkedin.com/in/shauryatiwari120/',
    'https://x.com/Shauryatiwari77',
    'https://www.instagram.com/thisisshaurya_',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Noida',
    addressRegion: 'Delhi NCR, Uttar Pradesh',
    addressCountry: 'IN',
  },
  homeLocation: {
    '@type': 'Place',
    name: 'Noida, Delhi NCR, India',
  },
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Deep Learning',
    'Computer Vision',
    'YOLOv8',
    'DeepSORT',
    'RAG Pipelines',
    'LangChain',
    'FAISS',
    'LLMs',
    'Python',
    'Next.js',
    'React.js',
    'Node.js',
    'FastAPI',
    'Socket.io',
    'Full-Stack Web Development',
    'On-Page SEO',
    'DevOps',
    'Docker',
    'Graphite Sketching',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  name: 'Shaurya Tiwari Portfolio',
  url: BASE_URL,
  description:
    'Portfolio website of Shaurya Tiwari — AI & Machine Learning Engineer, GenAI Engineer, Full-Stack Developer, and graphite artist in Noida, Delhi NCR.',
  publisher: {
    '@id': `${BASE_URL}/#shaurya-tiwari`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${newsreader.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* ✅ Favicons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <meta name="theme-color" content="#000000" />

        {/* ✅ JSON-LD: Person Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        {/* ✅ JSON-LD: Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <LoadingProvider>
          <PreloaderWrapper>
            {children}
          </PreloaderWrapper>
        </LoadingProvider>
      </body>
    </html>
  );
}
