"use client";

import { useEffect, useState } from "react";
import { X, Heart, ExternalLink, CheckCircle2, Terminal, Server } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Project } from "@/data/portfolio-data";
import { toggleProjectLike } from "@/lib/supabase";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function getInitialLikeState(projectId: string): { likes: number; hasLiked: boolean } {
  if (typeof window === "undefined") {
    return { likes: 0, hasLiked: false };
  }
  const saved = localStorage.getItem(`dammar_likes_${projectId}`);
  if (saved) {
    const parsed = parseInt(saved, 10);
    return { likes: Number.isNaN(parsed) ? 0 : parsed, hasLiked: true };
  }
  return { likes: 0, hasLiked: false };
}

function ProjectModalContent({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [likeState, setLikeState] = useState(() => getInitialLikeState(project.id));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleLike = async () => {
    if (likeState.hasLiked) return;
    const newCount = await toggleProjectLike(project.id);
    setLikeState({ likes: newCount, hasLiked: true });
  };

  const statusColors = {
    lime: "bg-party-lime text-olive-950",
    lavender: "bg-party-lavender text-olive-950",
    cream: "bg-party-cream text-olive-950",
    sky: "bg-party-sky text-olive-950",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-olive-950/85 backdrop-blur-sm">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-party-card border-2 border-party-border rounded-3xl p-6 sm:p-8 party-shadow-ink-lg z-10">
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-party-border">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span
                className={`text-[11px] font-mono font-bold uppercase px-3 py-1 rounded-full ${
                  statusColors[project.statusColor]
                }`}
              >
                {project.status}
              </span>
              <span className="text-xs font-mono text-party-cream/65">
                {project.category}
              </span>
              {project.metricsOrScope && (
                <span className="text-xs font-mono text-party-lavender bg-olive-850 px-2.5 py-0.5 rounded-full border border-party-border">
                  {project.metricsOrScope}
                </span>
              )}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-party-cream tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm font-mono text-party-lime mt-0.5">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-2xl bg-olive-850 text-party-cream border border-party-border hover:border-party-cream/40 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-6">
          {/* Overview */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-party-cream/60 mb-2">
              Deskripsi Proyek
            </h4>
            <p className="text-sm sm:text-base text-party-cream/85 leading-relaxed font-sans">
              {project.fullDescription}
            </p>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-party-cream/60 mb-2.5 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-party-lime" />
              Teknologi &amp; Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-xl bg-olive-850 text-party-cream font-mono text-xs border border-party-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          {project.keyFeatures.length > 0 && (
            <div className="p-5 rounded-2xl bg-olive-900 border border-party-border">
              <h4 className="text-xs font-mono uppercase tracking-wider text-party-lime mb-3 flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4 text-party-lime" />
                Fitur Utama &amp; Implementasi
              </h4>
              <ul className="space-y-2">
                {project.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-party-cream/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-party-lime mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Highlights */}
          {project.technicalHighlights.length > 0 && (
            <div className="p-5 rounded-2xl bg-olive-900 border border-party-border">
              <h4 className="text-xs font-mono uppercase tracking-wider text-party-lavender mb-3 flex items-center gap-1.5 font-bold">
                <Server className="w-4 h-4 text-party-lavender" />
                Sorotan Teknis &amp; Arsitektur
              </h4>
              <ul className="space-y-2">
                {project.technicalHighlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-party-cream/85 font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-party-lavender mt-2 shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-party-border">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-mono font-bold transition-colors ${
                likeState.hasLiked
                  ? "bg-party-lavender text-olive-950 border-olive-950"
                  : "bg-olive-850 text-party-cream border-party-border hover:border-party-lavender hover:text-party-lavender"
              }`}
            >
              <Heart className={`w-4 h-4 ${likeState.hasLiked ? "fill-olive-950" : ""}`} />
              <span>
                {likeState.hasLiked ? `Appreciated (${likeState.likes})` : "Appreciate Project"}
              </span>
            </button>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-olive-850 text-party-cream hover:text-party-lime border border-party-border text-xs font-mono font-bold transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-party-lime text-olive-950 font-bold text-xs uppercase tracking-wide border-2 border-olive-950 hover:bg-party-lime-muted transition-colors"
                >
                  <span>Live App</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;
  return <ProjectModalContent key={project.id} project={project} onClose={onClose} />;
}
