"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, Terminal, Mail, Award, CheckCircle2, Layers, GraduationCap, MapPin, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ParallaxLayer } from "@/components/scroll-motion";

type WidgetTab = "profile" | "academic" | "focus";

export default function Hero() {
  const { profile, education } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState<WidgetTab>("profile");

  const statCardStyles = {
    lime: "bg-party-lime text-olive-950 border-olive-950",
    lavender: "bg-party-lavender text-olive-950 border-olive-950",
    cream: "bg-party-cream text-olive-950 border-olive-950",
    sky: "bg-party-sky text-olive-950 border-olive-950",
  };

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Parallax Background Plane: Architectural Dot Grid & Swiss Frame Accents */}
      <ParallaxLayer
        speed={-0.18}
        className="absolute -top-24 -bottom-24 inset-x-0 pointer-events-none"
      >
        <div className="w-full h-full party-grid-pattern" />
        {/* Crisp geometric Swiss framing lines (non-glowing) */}
        <div className="hidden lg:block absolute top-28 right-12 w-32 h-32 border-t-2 border-r-2 border-party-border/60 rounded-tr-3xl" />
        <div className="hidden lg:block absolute bottom-24 left-12 w-24 h-24 border-b-2 border-l-2 border-party-lime/25 rounded-bl-3xl" />
      </ParallaxLayer>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Swiss Editorial Metadata Bar (Replaces AI-slop rounded pill) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pb-4 mb-8 border-b border-party-border text-xs font-mono tracking-wider uppercase text-party-cream/75">
          <span className="text-party-lime font-bold">{profile.location}</span>
          <span className="text-party-border-light">/</span>
          <span>{education.institution}</span>
          <span className="text-party-border-light">/</span>
          <span className="text-party-lavender font-semibold">
            {education.major} · IPK 3,95
          </span>
        </div>

        {/* Multi-Plane Parallax Grid: Headline + Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-14">
          <ParallaxLayer speed={0.04} desktopOnly className="lg:col-span-7 space-y-5">
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-black tracking-tight text-party-cream leading-[1.06]">
              Hi, I&apos;m{" "}
              <span className="inline-block bg-party-lime text-olive-950 px-3.5 py-1 rounded-2xl border-2 border-olive-950 party-shadow-ink mt-1">
                {profile.fullName}.
              </span>
              <span className="block mt-3 text-party-lavender">
                Full-Stack &amp; Mobile Developer.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-party-cream/85 max-w-2xl leading-relaxed pt-1">
              Membangun backend REST API terintegrasi (Java Spring Boot, Midtrans, MySQL),
              aplikasi mobile berbasis Flutter &amp; Supabase, serta memimpin tim dan mengajar
              teknologi cloud sebagai{" "}
              <span className="text-party-lime font-semibold underline decoration-party-lime/50 underline-offset-4">
                Master Trainer AWS
              </span>
              .
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-party-lime text-olive-950 font-bold text-sm tracking-wide uppercase border-2 border-olive-950 party-shadow-ink hover:bg-party-lime-muted transition-all active:translate-x-0.5 active:translate-y-0.5"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4" />
              </Link>

              <Link
                href="#explorer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-party-lavender text-olive-950 font-bold text-sm tracking-wide uppercase border-2 border-olive-950 party-shadow-ink hover:bg-party-lavender-dark transition-all active:translate-x-0.5 active:translate-y-0.5"
              >
                <Layers className="w-4 h-4" />
                Profile Explorer
              </Link>

              <a
                href={profile.cvUrl}
                download="CV_Dammar_Sanggalie.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-party-cream text-olive-950 font-bold text-sm tracking-wide uppercase border-2 border-olive-950 party-shadow-ink hover:bg-party-cream-dark transition-all active:translate-x-0.5 active:translate-y-0.5"
                aria-label="Download CV Dammar Sanggalie (PDF)"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-olive-850 text-party-cream border-2 border-party-border hover:border-party-lime hover:text-party-lime transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-olive-850 text-party-cream border-2 border-party-border hover:border-party-lavender hover:text-party-lavender transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="p-3.5 rounded-2xl bg-olive-850 text-party-cream border-2 border-party-border hover:border-party-cream hover:text-party-lime transition-colors"
                  aria-label="Email Dammar Sanggalie"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </ParallaxLayer>

          {/* Right Column: Interactive Profile Card on Counter-Parallax Plane */}
          <ParallaxLayer speed={-0.08} desktopOnly className="lg:col-span-5">
            <div className="rounded-3xl bg-party-card border-2 border-party-border party-shadow-ink-lg overflow-hidden">
              {/* Top Bar */}
              <div className="px-5 py-3.5 bg-olive-850 border-b border-party-border flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-party-lime text-olive-950 text-[11px] font-mono font-bold uppercase">
                    Profile Overview
                  </span>
                  <span className="text-xs font-mono text-party-cream/60">
                    {profile.handle}
                  </span>
                </div>

                {/* Mode Switcher */}
                <div className="flex items-center gap-1 bg-olive-900 p-1 rounded-xl border border-party-border">
                  {(["profile", "academic", "focus"] as WidgetTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold capitalize transition-colors cursor-pointer ${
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
                <div className="flex items-center gap-4 pb-5 mb-5 border-b border-party-border">
                  <div className="w-14 h-14 rounded-2xl bg-party-lavender text-olive-950 flex items-center justify-center font-black text-xl border-2 border-olive-950 party-shadow-ink shrink-0">
                    DS
                  </div>
                  <div>
                    <h2 className="font-extrabold text-xl text-party-cream leading-tight">
                      {profile.fullName}
                    </h2>
                    <p className="text-xs font-mono text-party-cream/70 flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-party-lime" />
                      {profile.location}
                    </p>
                  </div>
                </div>

                {activeTab === "profile" && (
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center gap-3 bg-olive-850 p-3 rounded-2xl border border-party-border">
                      <Award className="w-4 h-4 text-party-lime shrink-0" />
                      <span className="text-party-cream/85">
                        <strong className="text-party-cream">Master Trainer:</strong> Yayasan Sagasitas Indonesia
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-olive-850 p-3 rounded-2xl border border-party-border">
                      <CheckCircle2 className="w-4 h-4 text-party-lavender shrink-0" />
                      <span className="text-party-cream/85">
                        <strong className="text-party-cream">Project Manager:</strong> Kost Finder (Diginesa)
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-olive-850 p-3 rounded-2xl border border-party-border">
                      <Terminal className="w-4 h-4 text-party-sky shrink-0" />
                      <span className="text-party-cream/85">
                        <strong className="text-party-cream">Core Stack:</strong> Spring Boot, Flutter, Supabase
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "academic" && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-party-lavender text-olive-950 border-2 border-olive-950">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-mono font-bold uppercase">
                          {education.semester}
                        </span>
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div className="font-extrabold text-base leading-snug">
                        {education.institution}
                      </div>
                      <div className="text-xs font-medium mt-0.5">
                        {education.faculty} — {education.major}
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-olive-850 border border-party-border text-xs font-mono">
                      <span className="text-party-cream/70">IPK Terkini</span>
                      <span className="text-party-lime font-bold">{education.gpa}</span>
                    </div>
                  </div>
                )}

                {activeTab === "focus" && (
                  <div className="space-y-2.5">
                    <p className="text-xs text-party-cream/80 leading-relaxed">
                      Bidang pengembangan utama yang dikerjakan:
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

                <div className="mt-5 pt-3.5 border-t border-party-border flex items-center justify-between text-[11px] font-mono">
                  <span className="text-party-cream/60">AVAILABILITY</span>
                  <span className="text-party-lime font-bold">OPEN FOR INTERNSHIP</span>
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>

        {/* 4 Color-Blocked Stats Bento Row with Alternating Parallax Drift */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          {profile.stats.map((stat, idx) => (
            <ParallaxLayer
              key={stat.label}
              speed={idx % 2 === 0 ? -0.04 : 0.04}
              desktopOnly
            >
              <div
                className={`h-full p-5 rounded-3xl border-2 party-shadow-ink transition-transform duration-200 hover:-translate-y-1 ${statCardStyles[stat.accent]}`}
              >
                <div className="text-3xl sm:text-4xl font-black tracking-tight">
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
