"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Explorer", href: "#explorer" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Stack", href: "#stack" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 px-4 sm:px-6 lg:px-8 pt-3.5 pb-3 ${
        scrolled
          ? "bg-olive-900/95 backdrop-blur-md border-b border-party-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-party-lime text-olive-950 font-black flex items-center justify-center text-sm tracking-tighter border-2 border-olive-950 party-shadow-ink group-hover:-translate-y-0.5 transition-transform">
            DS
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-party-cream text-base sm:text-lg leading-tight tracking-tight">
              {PORTFOLIO_DATA.profile.fullName}
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-party-lavender">
              Full-Stack · Mobile
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-olive-850 border border-party-border px-2.5 py-1.5 rounded-full">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-party-cream/80 hover:text-olive-950 hover:bg-party-lime transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="#contact"
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-party-cream text-olive-950 font-bold text-xs tracking-wide uppercase border-2 border-olive-950 party-shadow-ink hover:bg-party-lime transition-colors active:translate-x-0.5 active:translate-y-0.5"
          >
            Contact
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-2xl bg-olive-850 text-party-cream border border-party-border hover:bg-olive-800 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 p-4 bg-olive-850 border-2 border-party-border rounded-3xl party-shadow-ink-lg flex flex-col gap-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-2xl text-sm font-medium text-party-cream hover:bg-olive-800 hover:text-party-lime transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 mt-1 border-t border-party-border flex flex-col gap-2">
            <div className="text-xs font-mono text-party-cream/60 px-2 py-1">
              {PORTFOLIO_DATA.profile.location}
            </div>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl bg-party-lime text-olive-950 font-bold text-sm tracking-wide border-2 border-olive-950"
            >
              Contact Dammar Sanggalie
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
