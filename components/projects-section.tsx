"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ArrowDown, Filter } from "lucide-react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolio-data";
import ProjectModal from "./project-modal";
import { ScrollReveal } from "@/components/scroll-motion";

interface ProjectsSectionProps {
  highlightedProjectId?: string | null;
  highlightTick?: number;
  onClearHighlight?: () => void;
}

export default function ProjectsSection({
  highlightedProjectId = null,
  highlightTick = 0,
  onClearHighlight,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const categories = [
    "All",
    "Backend",
    "Mobile",
    "Management",
    "Web",
    "Machine Learning",
    "IoT",
    "Publication",
  ];

  // When a project is highlighted from Profile Explorer, always show "All" so the target card is visible
  const effectiveCategory = highlightedProjectId ? "All" : activeCategory;

  const filteredProjects =
    effectiveCategory === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === effectiveCategory);

  // Tampilkan hanya 6 proyek unggulan di awal sampai pengunjung menekan "View all"
  // (atau saat memilih kategori spesifik / highlight dari Profile Explorer)
  const effectiveShowAll = showAll || effectiveCategory !== "All" || Boolean(highlightedProjectId);
  const visibleProjects = effectiveShowAll
    ? filteredProjects
    : filteredProjects.filter((p) => p.featured);
  const hiddenCount = filteredProjects.length - visibleProjects.length;

  useEffect(() => {
    if (!highlightedProjectId || !highlightTick) return;

    const sectionEl = document.getElementById("projects");
    const cardEl = cardRefs.current[highlightedProjectId];

    if (cardEl && sectionEl) {
      const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
      const cardBottom = cardEl.getBoundingClientRect().bottom + window.scrollY;
      const navOffset = 88;

      // If the highlighted card is visible within the first viewport height below the section header,
      // scroll to the section header so "03 · Featured Work" is cleanly framed above the popped-up card.
      if (cardBottom - sectionTop < window.innerHeight - navOffset) {
        sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [highlightedProjectId, highlightTick]);

  const handleFilterClick = (cat: string) => {
    onClearHighlight?.();
    setActiveCategory(cat);
    setShowAll(false);
  };

  const handleCardClick = (project: Project) => {
    onClearHighlight?.();
    setSelectedProject(project);
  };

  const accentStyles = {
    lime: {
      hoverCard: "hover:border-party-lime",
      activeCard: "border-party-lime -translate-y-1.5 party-shadow-ink-lg",
      strip: "bg-party-lime",
    },
    lavender: {
      hoverCard: "hover:border-party-lavender",
      activeCard: "border-party-lavender -translate-y-1.5 party-shadow-ink-lg",
      strip: "bg-party-lavender",
    },
    cream: {
      hoverCard: "hover:border-party-cream",
      activeCard: "border-party-cream -translate-y-1.5 party-shadow-ink-lg",
      strip: "bg-party-cream",
    },
    sky: {
      hoverCard: "hover:border-party-sky",
      activeCard: "border-party-sky -translate-y-1.5 party-shadow-ink-lg",
      strip: "bg-party-sky",
    },
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-20 bg-olive-900 border-t border-party-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-party-lime mb-3">
                <span className="w-6 h-[2px] bg-party-lime" />
                <span>03 / Featured Work</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-party-cream tracking-tight">
                Things I&apos;ve Built &amp; Led
              </h2>
            </div>
            <p className="text-party-cream/75 text-sm sm:text-base max-w-md leading-relaxed">
              Backend systems, mobile apps, IoT projects, data research, and academic publications. Click any card for technical details.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <span className="text-xs font-mono text-party-cream/65 mr-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? PORTFOLIO_DATA.projects.length
                : PORTFOLIO_DATA.projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleFilterClick(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-all border cursor-pointer ${
                  effectiveCategory === cat
                    ? "bg-party-lime text-olive-950 border-olive-950 party-shadow-ink"
                    : "bg-olive-850 text-party-cream/75 border-party-border hover:border-party-cream/40 hover:text-party-cream"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => {
            const style = accentStyles[project.accentColor] || accentStyles.lime;
            const isHighlighted = highlightedProjectId === project.id;

            return (
              <button
                type="button"
                key={project.id}
                ref={(el) => {
                  cardRefs.current[project.id] = el;
                }}
                onClick={() => handleCardClick(project)}
                className={`group text-left rounded-3xl bg-party-card border-2 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer ${
                  isHighlighted
                    ? style.activeCard
                    : `border-party-border ${style.hoverCard} party-shadow-ink hover:-translate-y-1.5`
                }`}
              >
                <div className="w-full">
                  {/* Top color bar */}
                  <div className={`h-1.5 w-full ${style.strip}`} />

                  <div className="p-6 pb-0">
                    {/* Card Header */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono text-party-cream/60">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono text-party-cream/45">
                        {project.metricsOrScope}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3
                      className={`text-xl font-extrabold transition-colors mb-1 ${
                        isHighlighted
                          ? "text-party-lime"
                          : "text-party-cream group-hover:text-party-lime"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-party-lavender mb-3">
                      {project.subtitle}
                    </p>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-party-cream/80 leading-relaxed mb-5">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="w-full p-6 pt-0">
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-lg bg-olive-850 text-party-cream/85 border border-party-border text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 rounded-lg bg-olive-850 text-party-cream/55 text-[11px] font-mono">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Bottom Action Footer */}
                  <div
                    className={`pt-3 border-t border-party-border flex items-center justify-between text-xs font-mono transition-colors ${
                      isHighlighted
                        ? "text-party-lime"
                        : "text-party-cream/70 group-hover:text-party-lime"
                    }`}
                  >
                    <span className="font-semibold">
                      {project.technologies.length} Technologies
                    </span>
                    <span className="flex items-center gap-1 font-bold">
                      Detail
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 transition-transform ${
                          isHighlighted
                            ? "translate-x-0.5 -translate-y-0.5"
                            : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }`}
                      />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {effectiveCategory === "All" && !highlightedProjectId && filteredProjects.length > 0 && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl border-2 font-bold text-sm tracking-wide uppercase transition-all active:translate-x-0.5 active:translate-y-0.5 cursor-pointer ${
                showAll
                  ? "bg-olive-850 text-party-cream border-party-border hover:border-party-cream/40"
                  : "bg-party-cream text-olive-950 border-olive-950 party-shadow-ink hover:bg-party-cream-dark"
              }`}
            >
              {showAll ? "Show less" : "View all projects"}
              <ArrowDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>

            {!showAll && hiddenCount > 0 && (
              <span className="text-[11px] font-mono uppercase tracking-wider text-party-cream/45">
                +{hiddenCount} more projects
              </span>
            )}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
