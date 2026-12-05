"use client";

import { MapPin, Calendar, Trophy } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ScrollReveal } from "@/components/scroll-motion";

export default function ExperienceSection() {
  const { experiences, achievements } = PORTFOLIO_DATA;

  const accentColors = {
    lime: {
      border: "hover:border-party-lime",
      pill: "bg-party-lime text-olive-950",
      dot: "bg-party-lime",
    },
    lavender: {
      border: "hover:border-party-lavender",
      pill: "bg-party-lavender text-olive-950",
      dot: "bg-party-lavender",
    },
    cream: {
      border: "hover:border-party-cream",
      pill: "bg-party-cream text-olive-950",
      dot: "bg-party-cream",
    },
  };

  return (
    <section id="experience" className="scroll-mt-20 py-20 bg-olive-950 border-t border-party-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-party-lavender mb-3">
                <span className="w-6 h-[2px] bg-party-lavender" />
                <span>04 / Leadership &amp; Background</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-party-cream tracking-tight">
                Experience &amp; Achievements
              </h2>
            </div>
            <p className="text-party-cream/75 text-sm sm:text-base max-w-md leading-relaxed">
              Pengalaman memimpin tim rekayasa perangkat lunak, mengajar cloud &amp; generative AI, mengelola publikasi organisasi, serta berpartisipasi di hackathon nasional.
            </p>
          </div>
        </ScrollReveal>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {experiences.map((exp) => {
            const style = accentColors[exp.accentColor] || accentColors.lime;

            return (
              <div
                key={exp.id}
                className={`p-7 rounded-3xl bg-party-card border-2 border-party-border ${style.border} party-shadow-ink flex flex-col justify-between transition-all duration-200 hover:-translate-y-1`}
              >
                <div>
                  {/* Header Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span
                      className={`text-[11px] font-mono font-bold uppercase px-3 py-1 rounded-full ${style.pill}`}
                    >
                      {exp.type}
                    </span>
                    <span className="text-xs font-mono text-party-cream/65 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Role & Org */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-party-cream mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-mono text-party-lavender font-semibold mb-2">
                    {exp.organization}
                  </p>
                  <p className="text-xs font-mono text-party-cream/55 flex items-center gap-1.5 mb-5">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2.5 pt-4 border-t border-party-border">
                    {exp.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-party-cream/80 leading-relaxed font-sans"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${style.dot} mt-2 shrink-0`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Achievements & Competitions Banner */}
        <div className="p-7 sm:p-8 rounded-3xl bg-olive-900 border-2 border-party-border party-shadow-ink-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-party-border">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-party-lime text-olive-950 flex items-center justify-center border-2 border-olive-950 party-shadow-ink shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-party-lime font-bold uppercase tracking-wider block">
                  Competitions &amp; Milestones
                </span>
                <h3 className="text-2xl font-black text-party-cream">
                  Hackathons &amp; Recognition
                </h3>
              </div>
            </div>
            <span className="self-start sm:self-auto text-xs font-mono px-3 py-1 rounded-full bg-olive-850 border border-party-border text-party-cream/75">
              2026 Highlights
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-olive-850 border border-party-border flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold text-olive-950 px-2.5 py-0.5 rounded-md bg-party-lavender">
                      {item.organizer}
                    </span>
                    <span className="text-xs font-mono text-party-cream/65">
                      {item.year} · {item.team}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-party-cream mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-party-cream/80 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-party-border text-xs leading-relaxed">
                  <span className="font-mono font-bold text-party-lime">Focus: </span>
                  <span className="text-party-cream/75">{item.problemSolved}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
