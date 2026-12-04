"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-olive-950 text-party-cream border-t border-party-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-party-border">
          {/* Logo & Headline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-party-lime text-olive-950 font-black flex items-center justify-center text-sm border-2 border-olive-950 party-shadow-ink">
              DS
            </div>
            <div>
              <span className="font-extrabold text-base text-party-cream block leading-tight">
                {PORTFOLIO_DATA.profile.fullName}
              </span>
              <span className="text-xs font-mono text-party-lavender">
                Full-Stack &amp; Mobile Developer · Surabaya, Indonesia
              </span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap gap-4 text-xs font-mono text-party-cream/70">
            <Link href="#about" className="hover:text-party-lime transition-colors">
              About
            </Link>
            <Link href="#explorer" className="hover:text-party-lime transition-colors">
              Explorer
            </Link>
            <Link href="#projects" className="hover:text-party-lime transition-colors">
              Projects
            </Link>
            <Link href="#experience" className="hover:text-party-lime transition-colors">
              Experience
            </Link>
            <Link href="#stack" className="hover:text-party-lime transition-colors">
              Tech Stack
            </Link>
            <Link href="#contact" className="hover:text-party-lime transition-colors">
              Contact
            </Link>
          </div>

          {/* Scroll to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-olive-850 hover:border-party-lime text-party-cream text-xs font-mono border border-party-border transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-party-cream/55">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.fullName}.
          </div>
          <div className="flex items-center gap-2">
            <span>Next.js</span>
            <span>·</span>
            <span>Tailwind CSS</span>
            <span>·</span>
            <span>Supabase</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
