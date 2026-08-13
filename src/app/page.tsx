"use client";

import { PcbBackground } from "@/components/graphics/pcb-background";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CommandPalette } from "@/components/layout/command-palette";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Expertise } from "@/components/sections/expertise";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Patent } from "@/components/sections/patent";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Timeline } from "@/components/sections/timeline";
import { GithubActivity } from "@/components/sections/github-activity";
import { Philosophy } from "@/components/sections/philosophy";
import { Contact } from "@/components/sections/contact";
import { SignalLine } from "@/components/graphics/waveform";

/**
 * Main landing page — composes all sections into a single scrollable experience.
 */
export default function Home() {
  return (
    <>
      <PcbBackground />
      <Navbar />
      <CommandPalette />

      <main className="relative z-10">
        <Hero />
        <SignalLine />
        <About />
        <Expertise />
        <SignalLine />
        <Skills />
        <Projects />
        <SignalLine />
        <Patent />
        <Experience />
        <Education />
        <SignalLine />
        <Timeline />
        <GithubActivity />
        <SignalLine />
        <Philosophy />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
