"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { skillsData, SkillItem } from "@/content/skills";
import { cn } from "@/lib/utils";

export function Skills() {
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);

  const categories = ["All", "Content", "Marketing", "Tools", "Other"] as const;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative w-full border-t border-ink-900/10 bg-paper-100 px-4 py-24 md:py-32"
      aria-label="Capabilities and Craft Skills"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between border-b border-ink-900/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-clay uppercase">
                Section 05 // Competencies
              </span>
              <span className="text-ink-400">/</span>
              <span className="font-mono text-xs text-ink-500 uppercase">
                Typographic Composition
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 md:text-5xl">
              CRAFT &amp; CAPABILITIES.
            </h2>
          </div>
          <p className="mt-4 font-mono text-xs tracking-widest text-ink-500 uppercase md:mt-0">
            TOOLS • MARKETING • PRODUCTION
          </p>
        </div>

        {/* Quiet Category Filter */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-4 py-1 font-mono text-xs tracking-wider transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-ink-900",
                activeCategory === cat
                  ? "bg-ink-900 text-paper-50 font-semibold"
                  : "bg-paper-200 text-ink-600 hover:bg-paper-300 hover:text-ink-900"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Context Tooltip Bar */}
        <div className="mt-8 min-h-[46px] rounded-sm border border-ink-900/15 bg-paper-200/60 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-clay uppercase tracking-wider">
              {activeSkill ? activeSkill.name : "Interactive Detail"}
            </span>
            <span className="text-ink-400">→</span>
            <span className="font-sans text-xs md:text-sm text-ink-700">
              {activeSkill
                ? activeSkill.contextTag
                : "Hover or focus any skill below to reveal its exact real-world application."}
            </span>
          </div>

          <span className="hidden font-mono text-[10px] text-ink-500 uppercase tracking-widest sm:inline">
            Zero Fake Progress Bars
          </span>
        </div>

        {/* Typographic Cloud / Editorial Composition */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-8 md:gap-x-10 md:gap-y-12">
          {filteredSkills.map((skill, index) => {
            const isPrimary = skill.significance === "primary";
            const isHovered = activeSkill?.name === skill.name;

            return (
              <button
                key={skill.name}
                onMouseEnter={() => setActiveSkill(skill)}
                onMouseLeave={() => setActiveSkill(null)}
                onFocus={() => setActiveSkill(skill)}
                onBlur={() => setActiveSkill(null)}
                className={cn(
                  "group relative transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-clay rounded-xs",
                  isHovered && "scale-105"
                )}
              >
                <span
                  className={cn(
                    "block transition-colors duration-200 text-left",
                    isPrimary
                      ? "font-serif text-3xl font-medium tracking-tight md:text-5xl"
                      : "font-sans text-xl font-normal tracking-wide text-ink-600 md:text-3xl",
                    isHovered ? "text-clay underline decoration-clay underline-offset-8" : "text-ink-900"
                  )}
                >
                  {skill.name}
                </span>

                <span className="block font-mono text-[10px] uppercase tracking-widest text-ink-400 group-hover:text-clay">
                  {skill.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tools Specific Callout Cards */}
        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-sm border border-ink-900/10 bg-paper-50 p-6 shadow-xs">
            <span className="font-mono text-xs text-clay font-semibold uppercase tracking-wider">
              Tool 01 // Video Production
            </span>
            <h3 className="mt-2 font-serif text-2xl font-medium text-ink-900">
              CapCut
            </h3>
            <p className="mt-2 font-sans text-sm text-ink-600">
              Pacing, dynamic rhythm, audio sync, sound effects, and tailored vertical aspect ratio delivery for high-retention Instagram Reels.
            </p>
          </div>

          <div className="rounded-sm border border-ink-900/10 bg-paper-50 p-6 shadow-xs">
            <span className="font-mono text-xs text-clay font-semibold uppercase tracking-wider">
              Tool 02 // Visual Design
            </span>
            <h3 className="mt-2 font-serif text-2xl font-medium text-ink-900">
              Canva
            </h3>
            <p className="mt-2 font-sans text-sm text-ink-600">
              Editorial typography layouts, digital posters, social thumbnails, promotional banners, and media team collateral for campus and brand campaigns.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}