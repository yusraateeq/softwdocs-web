import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Expertise } from "@/components/home/Expertise";
import { Approach } from "@/components/home/Approach";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Technology } from "@/components/home/Technology";
import { WhySoftwDocs } from "@/components/home/WhySoftwDocs";
import { EngineeringPrinciples } from "@/components/home/EngineeringPrinciples";
import { FinalCTA } from "@/components/home/FinalCTA";
import { fetchProjectsLive } from "@/sanity/lib/projects";

export default async function Home() {
  const projects = await fetchProjectsLive();

  return (
    <div className="relative flex min-h-screen flex-col bg-obsidian">
      <main id="main-content" className="flex-1">
        <Hero />
        <Manifesto />
        <Expertise />
        <Approach />
        <FeaturedWork projects={projects} />
        <Technology />
        <WhySoftwDocs />
        <EngineeringPrinciples />
        <FinalCTA />
      </main>
    </div>
  );
}
