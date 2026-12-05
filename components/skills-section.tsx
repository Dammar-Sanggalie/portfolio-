"use client";

import { Code2, Smartphone, Server, Database, Wrench, Users } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ScrollReveal } from "@/components/scroll-motion";

export default function SkillsSection() {
  const { skillCategories } = PORTFOLIO_DATA;

  const categoryIcons = [Code2, Smartphone, Server, Database, Wrench, Users];

  const accentStyles = {
    lime: {
      header: "text-party-lime",
      dot: "bg-party-lime",
      tag: "bg-party-lime/15 text-party-lime border-party-lime/30",
    },
    lavender: {
      header: "text-party-lavender",
      dot: "bg-party-lavender",
      tag: "bg-party-lavender/15 text-party-lavender border-party-lavender/30",
    },
    cream: {
      header: "text-party-cream",
      dot: "bg-party-cream",
      tag: "bg-party-cream/15 text-party-cream border-party-cream/30",
    },
    sky: {
      header: "text-party-sky",
      dot: "bg-party-sky",
      tag: "bg-party-sky/15 text-party-sky border-party-sky/30",
    },
  };

  return (
    <section id="stack" className="scroll-mt-20 py-20 bg-olive-900 border-t border-party-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-party-cream/85 mb-3">
                <span className="w-6 h-[2px] bg-party-cream" />
                <span>05 / Technical Arsenal</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-party-cream tracking-tight">
                Technologies I Work With
              </h2>
            </div>
            <p className="text-party-cream/75 text-sm sm:text-base max-w-md leading-relaxed">
              Bahasa pemrograman, framework, database, layanan cloud, dan tools yang digunakan dalam pengembangan proyek maupun pelatihan.
            </p>
          </div>
        </ScrollReveal>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const style = accentStyles[category.accent] || accentStyles.lime;
            const IconComponent = categoryIcons[idx % categoryIcons.length];

            return (
              <div
                key={category.title}
                className="p-6 rounded-3xl bg-party-card border-2 border-party-border party-shadow-ink flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 pb-4 mb-3 border-b border-party-border">
                    <div className="p-2.5 rounded-xl bg-olive-850 text-party-cream border border-party-border">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className={`text-base font-extrabold tracking-tight ${style.header}`}>
                        {category.title}
                      </h3>
                      <span className="text-[11px] font-mono text-party-cream/55">
                        {category.skills.length} Technologies &amp; Tools
                      </span>
                    </div>
                  </div>

                  {/* Clean Divided Tech Rows */}
                  <div className="divide-y divide-party-border/60">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex flex-wrap items-center justify-between py-2.5 gap-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${style.dot}`} />
                          <span className="text-xs sm:text-sm font-semibold text-party-cream">
                            {skill.name}
                          </span>
                        </div>

                        {skill.context && (
                          <span
                            className={`text-[11px] font-mono px-2.5 py-0.5 rounded-lg border ${style.tag}`}
                          >
                            {skill.context}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
