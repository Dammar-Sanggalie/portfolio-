"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import BentoOverview from "@/components/bento-overview";
import ProfileExplorer from "@/components/profile-explorer";
import ProjectsSection from "@/components/projects-section";
import ExperienceSection from "@/components/experience-section";
import SkillsSection from "@/components/skills-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { ScrollProgressBar } from "@/components/scroll-motion";

export default function PortfolioShell() {
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);
  const [highlightTick, setHighlightTick] = useState(0);

  const handleSelectProjectFromExplorer = (projectId: string) => {
    setHighlightedProjectId(projectId);
    setHighlightTick((prev) => prev + 1);
  };

  const handleClearHighlight = () => {
    setHighlightedProjectId(null);
  };

  return (
    <main className="min-h-screen bg-olive-900 text-party-cream selection:bg-party-lime selection:text-olive-950 font-sans">
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <BentoOverview />
      <ProfileExplorer onSelectProject={handleSelectProjectFromExplorer} />
      <ProjectsSection
        highlightedProjectId={highlightedProjectId}
        highlightTick={highlightTick}
        onClearHighlight={handleClearHighlight}
      />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
