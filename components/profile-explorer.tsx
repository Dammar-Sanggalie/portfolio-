"use client";

import { useState, useRef } from "react";
import { Search, Copy, Check, ArrowRight, Layers, Cpu, CheckCircle2, RotateCcw } from "lucide-react";
import { PORTFOLIO_DATA, ProfileExplorerTopic } from "@/data/portfolio-data";
import { ParallaxLayer, ScrollReveal } from "@/components/scroll-motion";

interface ProfileExplorerProps {
  onSelectProject?: (projectId: string) => void;
}

function findMatchingTopic(query: string): { topic: ProfileExplorerTopic; matched: boolean } {
  const q = query.trim().toLowerCase();
  const topics = PORTFOLIO_DATA.explorerTopics;

  let bestTopic: ProfileExplorerTopic | null = null;
  let bestScore = 0;

  for (const topic of topics) {
    let score = 0;
    for (const kw of topic.keywords) {
      const keyword = kw.toLowerCase();
      if (!keyword) continue;

      if (q === keyword) {
        // Kecocokan persis paling kuat
        score += keyword.length * 4;
      } else if (q.includes(keyword)) {
        // Query memuat keyword (mis. "bisa flutter dong" -> flutter)
        score += keyword.length;
      } else if (keyword.includes(q) && q.length >= 3) {
        // Keyword memuat query (mis. "spring bo" -> "spring boot")
        score += q.length * 0.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return { topic: bestTopic, matched: true };
  }

  return {
    matched: false,
    topic: {
      id: "custom",
      label: "General Summary",
      keywords: [],
      summaryTitle: `Dammar Sanggalie — Topic "${query}"`,
      summaryText:
        "Dammar Sanggalie is an Informatics Engineering student at UNESA (GPA 3.95) based in Surabaya, working across backend engineering (Java Spring Boot & MySQL), mobile development (Flutter & Dart), IoT monitoring (ESP32, MQTT, Go), data & machine learning (Python), and AWS Cloud training.",
      proofNote:
        "Try keywords such as Midtrans, Flutter, Supabase, ESP32, MQTT, JASIC, SHAP, Diginesa, MNC University, or AWS to view the most relevant project evidence.",
      recommendedProjectId: "event-konser-backend",
      recommendedProjectLabel: "Event Konser Project",
      stackTags: ["Spring Boot", "Flutter", "Next.js", "Supabase", "MySQL", "Python"],
    },
  };
}

const QUICK_KEYWORDS = ["Midtrans", "Flutter", "ESP32 & MQTT", "JASIC", "AWS"];

export default function ProfileExplorer({ onSelectProject }: ProfileExplorerProps) {
  const topics = PORTFOLIO_DATA.explorerTopics;
  const [activeTopic, setActiveTopic] = useState<ProfileExplorerTopic>(topics[0]);
  const [queryInput, setQueryInput] = useState("");
  const [activeQueryLabel, setActiveQueryLabel] = useState<string | null>(null);
  const [inputHint, setInputHint] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSelectTopic = (topic: ProfileExplorerTopic) => {
    setActiveTopic(topic);
    setActiveQueryLabel(null);
    setInputHint(null);
  };

  const runSearch = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      setInputHint("Enter a keyword first or select one of the focus tabs above.");
      inputRef.current?.focus();
      return;
    }
    setInputHint(null);
    const { topic } = findMatchingTopic(trimmed);
    setActiveTopic(topic);
    setActiveQueryLabel(trimmed);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(queryInput);
  };

  const handleQuickKeyword = (kw: string) => {
    setQueryInput(kw);
    runSearch(kw);
  };

  const handleReset = () => {
    setQueryInput("");
    setActiveQueryLabel(null);
    setInputHint(null);
    setActiveTopic(topics[0]);
  };

  const handleCopySummary = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(
        `${activeTopic.summaryTitle}\n\n${activeTopic.summaryText}\n\n${activeTopic.proofNote}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleProjectNavigate = () => {
    if (onSelectProject) {
      onSelectProject(activeTopic.recommendedProjectId);
    } else {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="explorer"
      className="scroll-mt-20 relative py-20 bg-olive-950 border-t border-party-border overflow-hidden"
    >
      {/* Parallax subtle grid plane */}
      <ParallaxLayer
        speed={-0.12}
        className="absolute -top-16 -bottom-16 inset-x-0 pointer-events-none party-grid-pattern-subtle"
      >
        <div className="w-full h-full" />
      </ParallaxLayer>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Swiss Editorial Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-party-lavender mb-3">
                <span className="w-6 h-[2px] bg-party-lavender" />
                <span>02 / Interactive Summary</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-party-cream tracking-tight">
                Profile Explorer
              </h2>
            </div>
            <p className="text-party-cream/75 text-sm sm:text-base max-w-md leading-relaxed">
              Select an area of expertise to view relevant experience, roles, and technologies.
            </p>
          </div>
        </ScrollReveal>

        {/* Explorer Container */}
        <ScrollReveal delay={80}>
        <div className="rounded-3xl bg-olive-900 border-2 border-party-border p-5 sm:p-7 party-shadow-ink-lg space-y-6">
          {/* Focus Selector & Search Controls */}
          <div className="rounded-2xl bg-olive-850 border-2 border-party-border p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-party-lime">
                Select Focus Area
              </span>
              {activeQueryLabel && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-party-cream/70 hover:text-party-lime transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset to default
                </button>
              )}
            </div>

            {/* 5 Topic Tabs */}
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => {
                const isActive = activeTopic.id === topic.id && !activeQueryLabel;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all border cursor-pointer ${
                      isActive
                        ? "bg-party-lime text-olive-950 border-olive-950 party-shadow-ink"
                        : "bg-olive-900 text-party-cream/80 border-party-border hover:border-party-cream/50 hover:text-party-cream"
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            {/* Keyword Filter Input */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-party-cream/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={inputRef}
                  type="text"
                  value={queryInput}
                  onChange={(e) => {
                    setQueryInput(e.target.value);
                    if (inputHint) setInputHint(null);
                  }}
                  placeholder="Search a skill or topic (e.g., Midtrans, Flutter, SHAP, Diginesa)..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-olive-900 border-2 border-party-border text-party-cream placeholder:text-party-cream/40 text-sm font-mono focus:outline-none focus:border-party-lime transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-party-lime text-olive-950 font-bold text-xs uppercase tracking-wider border-2 border-olive-950 party-shadow-ink hover:bg-party-lime-muted transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                Search Profile
              </button>
            </form>

            {/* Quick Keywords & Feedback */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-party-cream/55">Quick try:</span>
                {QUICK_KEYWORDS.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => handleQuickKeyword(kw)}
                    className="px-2 py-0.5 rounded-md bg-olive-900 border border-party-border text-party-cream/80 hover:border-party-lime hover:text-party-lime transition-colors cursor-pointer"
                  >
                    {kw}
                  </button>
                ))}
              </div>

              {inputHint ? (
                <span className="text-party-peach">{inputHint}</span>
              ) : activeQueryLabel ? (
                <span className="text-party-lime">
                  Showing match for: &quot;{activeQueryLabel}&quot;
                </span>
              ) : null}
            </div>
          </div>

          {/* 3 Color-Blocked Output Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Card 1: Summary (Lavender, 4 cols) */}
            <div className="lg:col-span-4 rounded-3xl bg-party-lavender text-olive-950 border-2 border-olive-950 party-shadow-ink p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-olive-950/15">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-olive-950 text-party-lavender">
                    Role Summary
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-olive-950/10 hover:bg-olive-950/20 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold tracking-tight mb-2.5">
                  {activeTopic.summaryTitle}
                </h3>
                <p className="text-sm text-olive-950/85 leading-relaxed font-medium">
                  {activeTopic.summaryText}
                </p>
              </div>
            </div>

            {/* Card 2: Proof & Implementation (Cream, 4 cols) */}
            <div className="lg:col-span-4 rounded-3xl bg-party-cream text-olive-950 border-2 border-olive-950 party-shadow-ink p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-olive-950/15">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-olive-950 text-party-cream">
                    Proof &amp; Implementation
                  </span>
                  <Cpu className="w-4 h-4 text-olive-950" />
                </div>
                <p className="text-sm text-olive-950/85 leading-relaxed font-medium">
                  {activeTopic.proofNote}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-olive-950/15 flex items-center gap-2 text-xs font-mono font-bold text-olive-950/80">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Dammar Sanggalie · UNESA</span>
              </div>
            </div>

            {/* Card 3: Stack & Project Link (Dark Olive, 4 cols) */}
            <div className="lg:col-span-4 rounded-3xl bg-olive-850 text-party-cream border-2 border-party-border p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-party-border">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-party-lime">
                    Related Stack
                  </span>
                  <Layers className="w-4 h-4 text-party-lime" />
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {activeTopic.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-olive-900 border border-party-border text-[11px] font-mono text-party-cream"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleProjectNavigate}
                className="w-full py-3 px-4 rounded-xl bg-party-lime text-olive-950 font-bold text-xs uppercase tracking-wide border-2 border-olive-950 party-shadow-ink hover:bg-party-lime-muted transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
              >
                <span>{activeTopic.recommendedProjectLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
