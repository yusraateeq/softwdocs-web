import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Expertise } from "@/components/home/Expertise";
import { Approach } from "@/components/home/Approach";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Technology } from "@/components/home/Technology";
import { WhySoftwDocs } from "@/components/home/WhySoftwDocs";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND, SITE_URL } from "@/lib/constants";
import { homePageSchema } from "@/lib/seo/schema";
import { fetchProjectsLive } from "@/sanity/lib/projects";

export const metadata: Metadata = {
  title: {
    absolute:
      "SoftwDocs | Global Software Engineering, Agentic AI & Automation Company",
  },
  description:
    "SoftwDocs delivers custom software development, Agentic AI systems, automation, cloud engineering, DevOps, and digital platforms for businesses worldwide.",
  keywords: [
    "SoftwDocs",
    "Softw Docs",
    "SoftwDocs company",
    "SoftwDocs software engineering",
    "global software engineering company",
    "Agentic AI development company",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    url: SITE_URL,
    siteName: BRAND.name,
    title: "SoftwDocs | Global Software Engineering & Agentic AI Company",
    description:
      "Custom software, Agentic AI, automation, cloud engineering, and digital platforms delivered remotely for businesses worldwide.",
  },
};

export default async function Home() {
  const projects = await fetchProjectsLive();

  return (
    <div className="relative flex min-h-screen flex-col bg-obsidian">
      <JsonLd schemas={[homePageSchema()]} />
      <main id="main-content" className="flex-1">
        <Hero />
        <Manifesto />
        <Expertise />
        <Approach />
        <FeaturedWork projects={projects} />
        <Technology />
        <WhySoftwDocs />
        <FinalCTA />
      </main>
    </div>
  );
}
