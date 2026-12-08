"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ChevronDown, Mail, Layers, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ParallaxLayer } from "@/components/scroll-motion";

type WidgetTab = "profile" | "academic" | "focus";

export default function Hero() {
  const { profile, education } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<WidgetTab>("profile");
  const cvMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || !cvMenuRef.current?.contains(event.target)) {
        cvMenuRef.current?.removeAttribute("open");
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  const statCardStyles = {
    lime: "bg-party-lime text-olive-950 border-olive-950",
    lavender: "bg-party-lavender text-olive-950 border-olive-950",
    cream: "bg-party-cream text-olive-950 border-olive-950",
    sky: "bg-party-sky text-olive-950 border-olive-950",
  };

  return (
    <section className="relative pt-24 pb-14 md:pb-20 overflow-hidden">
      {/* Parallax Background Plane: Architectural Dot Grid & Swiss Frame Accents */}
      <ParallaxLayer
        speed={-0.22}
        className="absolute -top-24 -bottom-24 inset-x-0 pointer-events-none"
      >
        <div className="w-full h-full party-grid-pattern" />
        {/* Crisp geometric Swiss framing lines (non-glowing) */}
        <div className="hidden lg:block absolute top-28 right-12 w-32 h-32 border-t-2 border-r-2 border-party-border/60 rounded-tr-3xl" />
        <div className="hidden lg:block absolute bottom-24 left-12 w-24 h-24 border-b-2 border-l-2 border-party-lime/25 rounded-bl-3xl" />
      </ParallaxLayer>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Swiss Editorial Metadata Bar (Replaces AI-slop rounded pill) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pb-3.5 mb-6 border-b border-party-border text-xs font-mono tracking-wider uppercase text-party-cream/75">
          <span className="text-party-lime font-bold">{profile.location}</span>
          <span className="text-party-border-light">/</span>
          <span>{education.institution}</span>
          <span className="text-party-border-light">/</span>
          <span className="text-party-lavender font-semibold">
            {education.major} · GPA 3.95
          </span>
        </div>

        {/* Multi-Plane Parallax Grid: Headline + Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-10">
          <ParallaxLayer speed={0.08} desktopOnly className="lg:col-span-7 z-20 space-y-5">
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-black tracking-tight text-party-cream leading-[1.06]">
              Hi, I&apos;m{" "}
              <span className="inline-block bg-party-lime text-olive-950 px-3.5 py-1 rounded-2xl border-2 border-olive-950 party-shadow-ink mt-1">
                {profile.fullName}.
              </span>
              <span className="block mt-2 text-party-lavender">
                Full-Stack &amp; Mobile Developer.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-party-cream/85 max-w-3xl leading-relaxed">
              Designing and building Spring Boot backends, cross-platform Flutter apps, and cloud
              infrastructure for production deployment. Active as an AWS Cloud trainer across
              universities and a published researcher in an academic journal.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-party-lime text-olive-950 font-bold text-sm tracking-wide uppercase border-2 border-olive-950 party-shadow-ink hover:bg-party-lime-muted transition-all active:translate-x-0.5 active:translate-y-0.5"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4" />
              </Link>

              <Link
                href="#explorer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-party-lavender text-olive-950 font-bold text-sm tracking-wide uppercase border-2 border-olive-950 party-shadow-ink hover:bg-party-lavender-dark transition-all active:translate-x-0.5 active:translate-y-0.5"
              >
                <Layers className="w-4 h-4" />
                Profile Explorer
              </Link>

              <details ref={cvMenuRef} className="group relative">
                <summary
                  aria-label="Choose a CV language to download"
                  className="inline-flex cursor-pointer list-none items-center gap-2 rounded-2xl border-2 border-olive-950 bg-party-cream px-6 py-3 text-sm font-bold uppercase tracking-wide text-olive-950 party-shadow-ink transition-all hover:bg-party-cream-dark active:translate-x-0.5 active:translate-y-0.5"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>

                <div className="absolute left-0 top-full z-50 mt-3 w-64 rounded-2xl border-2 border-party-border bg-olive-850 p-2 party-shadow-ink-lg">
                  <p className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-party-lime">
                    Choose language
                  </p>
                  <a
                    href="/CV_Dammar_Sanggalie_EN.pdf"
                    download="CV_Dammar_Sanggalie_EN.pdf"
                    onClick={(event) =>
                      event.currentTarget.closest("details")?.removeAttribute("open")
                    }
                    className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-party-cream transition-colors hover:bg-olive-750 hover:text-party-lime"
                  >
                    <span>English</span>
                    <span className="flex items-center gap-2 font-mono text-[10px] text-party-cream/55 group-hover:text-party-lime">
                      EN <Download className="h-3.5 w-3.5" />
                    </span>
                  </a>
                  <a
                    href="/CV_Dammar_Sanggalie_ID.pdf"
                    download="CV_Dammar_Sanggalie_ID.pdf"
                    onClick={(event) =>
                      event.currentTarget.closest("details")?.removeAttribute("open")
                    }
                    className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-party-cream transition-colors hover:bg-olive-750 hover:text-party-lime"
                  >
                    <span>Bahasa Indonesia</span>
                    <span className="flex items-center gap-2 font-mono text-[10px] text-party-cream/55 group-hover:text-party-lime">
                      ID <Download className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </details>

              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-olive-850 text-party-cream border-2 border-party-border hover:border-party-lime hover:text-party-lime transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-olive-850 text-party-cream border-2 border-party-border hover:border-party-lavender hover:text-party-lavender transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="p-3 rounded-2xl bg-olive-850 text-party-cream border-2 border-party-border hover:border-party-cream hover:text-party-lime transition-colors"
                  aria-label="Email Dammar Sanggalie"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </ParallaxLayer>

          {/* Right Column: Interactive Profile Card on Counter-Parallax Plane */}
          <ParallaxLayer speed={-0.14} desktopOnly className="lg:col-span-5 z-10">
            <div className="rounded-3xl bg-party-card border-2 border-party-border party-shadow-ink-lg overflow-hidden">
              {/* Top Bar */}
              <div className="px-5 py-3.5 bg-olive-850 border-b border-party-border">
                <div className="flex items-baseline justify-between gap-3 pb-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-party-lime">
                    Profile Overview
                  </span>
                  <span className="text-[11px] font-mono text-party-cream/50 truncate">
                    {profile.handle}
                  </span>
                </div>

                {/* Mode Switcher */}
                <div className="grid grid-cols-3 gap-1 bg-olive-900 p-1 rounded-xl border border-party-border">
                  {(["profile", "academic", "focus"] as WidgetTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold capitalize transition-colors cursor-pointer ${
                        activeTab === tab
                          ? "bg-party-cream text-olive-950"
                          : "text-party-cream/70 hover:text-party-cream"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="pb-5 mb-2 border-b border-party-border">
                  <h2 className="font-extrabold text-xl text-party-cream leading-tight">
                      {profile.fullName}
                    </h2>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-party-cream/55 mt-1 truncate">
                      {profile.location}
                    </p>
                </div>

                {activeTab === "profile" && (
                  <dl className="divide-y divide-party-border/70">
                    {[
                      {
                        label: "Master Trainer",
                        value: "Yayasan Sagasitas Indonesia",
                      },
                      {
                        label: "Project Manager",
                        value: "Diginesa",
                      },
                      {
                        label: "Core Stack",
                        value: "Spring Boot · Flutter",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-5 py-3"
                      >
                        <dt className="text-[11px] font-mono uppercase tracking-wider text-party-cream/50">
                          {row.label}
                        </dt>
                        <dd className="text-right text-xs font-semibold text-party-cream">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {activeTab === "academic" && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-party-lavender text-olive-950 border-2 border-olive-950">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-mono font-bold uppercase">
                          {education.semester}
                        </span>
                        <span className="text-[11px] font-mono uppercase">
                          {education.period}
                        </span>
                      </div>
                      <div className="font-extrabold text-base leading-snug">
                        {education.institution}
                      </div>
                      <div className="text-xs font-medium mt-0.5">
                        {education.faculty} — {education.major}
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-olive-850 border border-party-border text-xs font-mono">
                      <span className="text-party-cream/70">Current GPA</span>
                      <span className="text-party-lime font-bold">{education.gpa}</span>
                    </div>
                  </div>
                )}

                {activeTab === "focus" && (
                  <div className="space-y-2.5">
                    <p className="text-xs text-party-cream/80 leading-relaxed">
                      Primary engineering and training focus areas:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Full-Stack Web",
                        "Mobile Apps (Flutter)",
                        "REST API & Backend",
                        "PostgreSQL / MySQL",
                        "AWS Cloud",
                        "Data & ML",
                      ].map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-xl bg-olive-850 border border-party-border text-xs font-mono text-party-cream"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ParallaxLayer>
        </div>

        {/* 4 Color-Blocked Stats Bento Row with Alternating Parallax Drift */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          {profile.stats.map((stat, idx) => (
            <ParallaxLayer
              key={stat.label}
              speed={idx % 2 === 0 ? -0.08 : 0.08}
              desktopOnly
            >
              <div
                className={`@container h-full ${
                  stat.value.length > 8 ? "p-3 sm:p-5" : "p-5"
                } rounded-3xl border-2 party-shadow-ink transition-transform duration-200 hover:-translate-y-1 ${statCardStyles[stat.accent]}`}
              >
                <div
                  className={`font-black tracking-tight ${
                    stat.value.length > 8
                      ? "text-[clamp(1.125rem,13cqw,2.25rem)] leading-tight break-words"
                      : "text-3xl sm:text-4xl"
                  }`}
                >
                  {stat.value}
                </div>
                <div className="text-sm font-bold mt-1">{stat.label}</div>
                <div className="text-xs font-mono opacity-75 mt-0.5">{stat.note}</div>
              </div>
            </ParallaxLayer>
          ))}
        </div>
      </div>
    </section>
  );
}
