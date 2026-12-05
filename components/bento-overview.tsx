"use client";

import { GraduationCap, Server, Cloud, Users } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { ParallaxLayer, ScrollReveal } from "@/components/scroll-motion";

export default function BentoOverview() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="about" className="scroll-mt-20 py-20 bg-olive-900 border-t border-party-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-party-lime mb-3">
                <span className="w-6 h-[2px] bg-party-lime" />
                <span>01 / Who I Am</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-party-cream tracking-tight">
                Modular Thinking,{" "}
                <span className="text-party-lime">Real-World Delivery.</span>
              </h2>
            </div>
            <p className="text-party-cream/75 text-sm sm:text-base max-w-md leading-relaxed">
              Tidak sekadar mengenal bahasa pemrograman — merancang sistem backend, mengintegrasikan database, mengelola tim, hingga deployment.
            </p>
          </div>
        </ScrollReveal>

        {/* Color-Blocked Bento Grid with Subtle Scroll Reveal & Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Backend Engineering (Chartreuse Lime Block, 7 cols) */}
          <ParallaxLayer speed={-0.03} desktopOnly className="md:col-span-7">
            <ScrollReveal className="h-full">
              <div className="h-full p-7 sm:p-8 rounded-3xl bg-party-lime text-olive-950 border-2 border-olive-950 party-shadow-ink-lg flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-lg bg-olive-950 text-party-lime text-xs font-mono font-bold uppercase tracking-wider">
                      Backend &amp; Systems
                    </span>
                    <Server className="w-6 h-6 text-olive-950" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
                    REST API Architecture &amp; Database Integration
                  </h3>
                  <p className="text-olive-950/85 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                    Mengembangkan sistem backend menggunakan <strong>Java 21 &amp; Spring Boot</strong>,
                    pengelolaan database <strong>MySQL &amp; PostgreSQL</strong>, integrasi pembayaran{" "}
                    <strong>Midtrans sandbox</strong>, hingga deployment ke VPS Ubuntu dengan{" "}
                    <strong>Nginx</strong>.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-olive-950/15">
                  {[
                    "Java 21",
                    "Spring Boot 3.5.6",
                    "MySQL / PostgreSQL",
                    "REST API",
                    "Midtrans Callback",
                    "Ubuntu VPS",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-xl bg-olive-950/10 text-olive-950 font-mono text-xs font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </ParallaxLayer>

          {/* Card 2: Academic Excellence (Soft Lilac Block, 5 cols) */}
          <ParallaxLayer speed={0.04} desktopOnly className="md:col-span-5">
            <ScrollReveal delay={100} className="h-full">
              <div className="h-full p-7 sm:p-8 rounded-3xl bg-party-lavender text-olive-950 border-2 border-olive-950 party-shadow-ink-lg flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-lg bg-olive-950 text-party-lavender text-xs font-mono font-bold uppercase tracking-wider">
                      Education
                    </span>
                    <GraduationCap className="w-6 h-6 text-olive-950" />
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">
                      3,95
                    </span>
                    <span className="text-sm font-bold text-olive-950/70 font-mono">
                      / 4.00 IPK
                    </span>
                  </div>
                  <h4 className="text-xl font-bold mb-1.5">{education.institution}</h4>
                  <p className="text-xs font-mono text-olive-950/75 uppercase tracking-wider mb-3">
                    {education.major} · {education.semester} ({education.period})
                  </p>
                  <p className="text-xs sm:text-sm text-olive-950/85 leading-relaxed">
                    {education.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-olive-950/15 flex items-center justify-between text-xs font-bold font-mono">
                  <span>FAKULTAS TEKNIK</span>
                  <span>SURABAYA, ID</span>
                </div>
              </div>
            </ScrollReveal>
          </ParallaxLayer>

          {/* Card 3: Cloud & Trainer Experience (Warm Cream Block, 6 cols) */}
          <ParallaxLayer speed={0.03} desktopOnly className="md:col-span-6">
            <ScrollReveal delay={80} className="h-full">
              <div className="h-full p-7 sm:p-8 rounded-3xl bg-party-cream text-olive-950 border-2 border-olive-950 party-shadow-ink-lg flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-lg bg-olive-950 text-party-cream text-xs font-mono font-bold uppercase tracking-wider">
                      Cloud &amp; Teaching
                    </span>
                    <Cloud className="w-6 h-6 text-olive-950" />
                  </div>
                  <h3 className="text-2xl font-extrabold tracking-tight mb-3">
                    Master Trainer — Yayasan Sagasitas Indonesia
                  </h3>
                  <p className="text-olive-950/85 text-sm leading-relaxed mb-4">
                    Mengajar ratusan peserta (mahasiswa dan guru) secara online maupun offline mengenai{" "}
                    <strong>AWS Cloud Computing Fundamentals</strong>, penggunaan{" "}
                    <strong>AWS Skill Builder</strong>, serta pengenalan Generative AI dan{" "}
                    <strong>AWS PartyRock</strong> di Universitas Pancasila, IPB, dan Yogyakarta.
                  </p>
                </div>
                <div className="bg-olive-950/5 p-3.5 rounded-2xl border border-olive-950/15 flex items-center justify-between text-xs font-mono">
                  <span className="font-bold">AWS Skill Builder &amp; PartyRock</span>
                  <span className="text-olive-950/75">Online &amp; Offline</span>
                </div>
              </div>
            </ScrollReveal>
          </ParallaxLayer>

          {/* Card 4: Leadership & Project Management (Dark Olive Card, 6 cols) */}
          <ParallaxLayer speed={-0.03} desktopOnly className="md:col-span-6">
            <ScrollReveal delay={160} className="h-full">
              <div className="h-full p-7 sm:p-8 rounded-3xl bg-party-card text-party-cream border-2 border-party-border party-shadow-ink-lg flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200 hover:border-party-lime/70">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-lg bg-olive-800 text-party-lime text-xs font-mono font-bold uppercase tracking-wider border border-party-border">
                      Leadership &amp; Delivery
                    </span>
                    <Users className="w-6 h-6 text-party-lime" />
                  </div>
                  <h3 className="text-2xl font-extrabold tracking-tight mb-3 text-party-cream">
                    Project Manager — Diginesa
                  </h3>
                  <p className="text-party-cream/80 text-sm leading-relaxed mb-4">
                    Memimpin tim beranggotakan 4–5 orang dalam pengerjaan platform{" "}
                    <strong>Kost Finder</strong>. Mengatur koordinasi progres, memeriksa repository
                    GitHub dan implementasi tim, memantau bug, serta mengawal hingga tahap deployment.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-3 border-t border-party-border">
                  <div className="p-3 rounded-2xl bg-olive-850 border border-party-border">
                    <span className="text-party-lime font-bold block">4–5 Members</span>
                    <span className="text-party-cream/65 text-[11px]">Cross-Functional Team</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-olive-850 border border-party-border">
                    <span className="text-party-lavender font-bold block">GitHub Review</span>
                    <span className="text-party-cream/65 text-[11px]">QA &amp; Deployment Flow</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
