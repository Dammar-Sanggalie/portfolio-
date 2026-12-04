"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, Terminal, Mail, Award, CheckCircle2, Layers, GraduationCap, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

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
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 party-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tagline Pill */}
        <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-olive-850 border border-party-border mb-7">
          <span className="w-2 h-2 rounded-full bg-party-lime" />
          <span className="text-xs font-mono font-medium text-party-cream/90 uppercase tracking-wider">
            {profile.location} · {education.institution}
          </span>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-party-lime text-olive-950 font-mono font-bold">
            IPK 3,95
          </span>
        </div>

        {/* Editorial Headline & Modular Profile Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7 space-y-5">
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
          </div>

          {/* Right Column: Interactive PartyRock-Style Profile Widget */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-party-card border-2 border-party-border party-shadow-ink-lg overflow-hidden">
              {/* Widget Top Bar (Authentic PartyRock Card Header) */}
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
                      onClick={() => setActiveTab(tab)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold capitalize transition-colors ${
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

              {/* Widget Content */}
              <div className="p-6">
                {/* Identity Row */}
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

                {/* Tab Views */}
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

                {/* Widget Footer */}
                <div className="mt-5 pt-3.5 border-t border-party-border flex items-center justify-between text-[11px] font-mono">
                  <span className="text-party-cream/60">AVAILABILITY</span>
                  <span className="text-party-lime font-bold">OPEN FOR INTERNSHIP</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Color-Blocked Stats Bento Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className={`p-5 rounded-3xl border-2 party-shadow-ink transition-transform duration-200 hover:-translate-y-1 ${statCardStyles[stat.accent]}`}
            >
              <div className="text-3xl sm:text-4xl font-black tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm font-bold mt-1">{stat.label}</div>
              <div className="text-xs font-mono opacity-75 mt-0.5">{stat.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
