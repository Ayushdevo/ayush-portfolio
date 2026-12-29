import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/portfolio";
import { CommandPalette } from "@/components/CommandPalette";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: `${SITE.name} — ${SITE.roleHeadline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.heroLead,
  keywords: [
    "Ayush Tiwari",
    "Ayush Tiwari IITG",
    "Ayush Tiwari IIT Guwahati",
    "Ayush Tiwari BTech DSAI",
    "B.Tech in Data Science and AI",
    "IIT Guwahati DSAI",
    "Ayushdevo",
    "LLM Engineer",
    "AI Engineer",
    "AI and Data Consultant",
    "LLM Evaluation",
    "DuckDB",
    "10x.ai",
    "Agencel MeetIQ",
    "BreakoutAI",
    "LangChain",
    "LangGraph",
    "Agent Harnesses",
    "Eval Environments",
    "RAG Systems",
    "ML Monitoring",
  ],
  authors: [{ name: SITE.name, url: SITE.github }],
  openGraph: {
    title: `${SITE.name} — ${SITE.roleHeadline}`,
    description: SITE.heroLead,
    url: SITE.siteUrl,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.roleHeadline}`,
    description: SITE.heroLead,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  alternateName: ["Ayushdevo", "Ayush Tiwari IITG"],
  url: SITE.siteUrl,
  email: `mailto:${SITE.email}`,
  jobTitle: SITE.roleHeadline,
  description:
    "Ayush Tiwari is pursuing a B.Tech in Data Science and Artificial Intelligence (DSAI) at IIT Guwahati (IITG), focused on LLM systems, hybrid RAG, AI evaluation, ML monitoring, and AI & data consulting.",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Guwahati",
    alternateName: "IITG",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: "B.Tech in Data Science and AI (DSAI)",
    recognizedBy: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Technology Guwahati",
    },
  },
  knowsAbout: [
    "Large Language Models (LLMs)",
    "LangChain",
    "LangGraph",
    "Agent Harnesses & Evaluation Environments",
    "LLM Evaluation & Hallucination Auditing",
    "Retrieval-Augmented Generation (RAG)",
    "Agentic AI",
    "Machine Learning Monitoring",
    "Data Drift Detection",
    "SQL & DuckDB Large-Scale Data Processing",
    "AI and Data Consulting",
    "Data Science",
  ],
  sameAs: [SITE.github, SITE.linkedin, SITE.kaggle],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink antialiased">
        <ScrollProgress />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <CommandPalette />
        <Analytics />
      </body>
    </html>
  );
}
