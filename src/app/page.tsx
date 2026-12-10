import { Footer } from "@/components/Footer";
import { Hackathons } from "@/components/Hackathons";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { SectionTitle } from "@/components/SectionTitle";
import { Timeline } from "@/components/Timeline";
import { SwarmCanvas } from "@/components/swarm/SwarmCanvas";
import { education, hackathons, projects, work } from "@/data/content";

export default function Home() {
  return (
    <main className="w-full bg-ink pb-16 text-paper">
      <SwarmCanvas />

      <Hero />

      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        <SectionTitle>About</SectionTitle>
        <p className="mt-[14px] max-w-[760px] text-pretty text-[18px] leading-[1.55] text-paper">
          Hey! I&apos;m Filippo,{" "}
          <b className="grad-text font-semibold">AI &amp; Signal Processing Engineer at H-FARM</b>, part of the
          team leading AI development at <b className="grad-text font-semibold">H-EALTH</b>, its new healthtech
          division. We work on <b className="grad-text font-semibold">local LLMs, edge AI and robotics</b>. Before
          that, at <b className="grad-text font-semibold">Reply</b>, I built multi-agent systems, fine-tuned
          LLMs and worked on backend infrastructure for autonomous vehicles at scale. In my spare time I maintain{" "}
          <b className="grad-text font-semibold">CtxVault</b>, an open source memory layer for AI agents.
        </p>

        <SectionTitle>Work experience</SectionTitle>
        <Timeline items={work} />

        <SectionTitle>Education</SectionTitle>
        <Timeline items={education} />

        <SectionTitle>Hackathons</SectionTitle>
        <Hackathons items={hackathons} />

        <SectionTitle>Projects</SectionTitle>
        <Projects items={projects} />

        <Footer />
      </div>
    </main>
  );
}
