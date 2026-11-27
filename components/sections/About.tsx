"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FileDown, Sparkles, Compass } from "lucide-react";
import { siteConfig } from "@/content/site";

export function About() {
  const [hasResumeFile, setHasResumeFile] = useState(true);

  useEffect(() => {
    // Check if the resume file is accessible via HEAD request
    fetch(siteConfig.resume.path, { method: "HEAD" })
      .then((res) => {
        if (!res.ok) setHasResumeFile(false);
      })
      .catch(() => {
        setHasResumeFile(false);
      });
  }, []);

  return (
    <section
      id="about"
      className="relative w-full border-t border-ink-900/10 bg-paper-100 px-4 py-24 md:py-32"
      aria-label="About Aditya Jha"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between border-b border-ink-900/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-clay uppercase">
                Section 01 // Introduction
              </span>
              <span className="text-ink-400">/</span>
              <span className="font-mono text-xs text-ink-500 uppercase">
                Fig. 03
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 md:text-5xl">
              THE PERSON BEHIND THE FRAME.
            </h2>
          </div>

          <p className="mt-4 font-mono text-xs tracking-widest text-ink-500 uppercase md:mt-0">
            CREATOR • CURATOR • FOUNDER
          </p>
        </div>

        {/* Editorial Content Grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column (5 cols) */}
          <div className="relative lg:col-span-5">
            <div className="group relative overflow-hidden rounded-sm border border-ink-900/15 bg-paper-200 shadow-md">
              {/* Handwritten note taped on top */}
              <div className="absolute top-4 left-4 z-20 -rotate-2 rounded-xs border border-sand-dark/40 bg-sand-light/95 px-3 py-1 shadow-xs">
                <span className="font-script text-base text-ink-800">
                  captured in real light
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/about.jpg"
                  alt="Aditya Jha personal portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center grayscale contrast-105 transition-all duration-700 group-hover:grayscale-0"
                />
              </div>

              <div className="flex items-center justify-between border-t border-ink-900/10 bg-paper-200/90 px-4 py-2.5 font-mono text-[11px] text-ink-600">
                <span>PORTRAIT // ARCHIVE</span>
                <span>FIG. 03</span>
              </div>
            </div>

            {/* Currently Snapshot Card */}
            <div className="mt-6 rounded-sm border border-ink-900/10 bg-paper-50 p-5">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-clay" />
                <span className="font-mono text-xs font-semibold tracking-wider text-ink-900 uppercase">
                  Currently
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 font-sans text-xs text-ink-700">
                <li className="flex items-start gap-2">
                  <span className="text-clay">•</span>
                  <span>
                    Pursuing B.Tech in CSE (AI &amp; ML) at VIT Bhopal University (2023–2027)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-clay">•</span>
                  <span>
                    Creator producing short-form fashion &amp; lifestyle content (@9adtya)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-clay">•</span>
                  <span>
                    Founder of MONKMENTHRIFT, circular fashion venture
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Copy Column (7 cols) */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Editorial Pull Quote */}
              <blockquote className="border-l-2 border-clay pl-6 font-serif text-xl leading-relaxed text-ink-900 italic md:text-2xl">
                &ldquo;Content isn&rsquo;t just frames strung together—it&rsquo;s how a brand speaks, how a silhouette feels, and how genuine ideas connect with real people.&rdquo;
              </blockquote>

              {/* Warm human editorial bio - strictly preserves factual truth without invention */}
              <div className="mt-8 space-y-5 font-sans text-base leading-relaxed text-ink-700">
                <p>
                  I am a creative and results-driven Social Media Content Creator with hands-on experience across Instagram content creation, brand promotions, and social commerce. Over the last 2–3 years, I have created multiple Reels generating <strong>1M+ organic views</strong>, mastering the subtle art of audio hooks, visual pacing, and community engagement.
                </p>

                <p>
                  My work spans thoughtful brand collaborations with companies like <strong>Suganda</strong>, <strong>Minofit</strong>, and <strong>Culture7</strong>, where I translate product narratives into authentic, aesthetic lifestyle stories. Beyond client work, I founded and ran <strong>MONKMENTHRIFT</strong>, an Instagram-based thrift business where I successfully sold <strong>90%</strong> of the inventory through content-driven product storytelling.
                </p>

                <p>
                  Passionate about digital marketing, creative storytelling, social media trends, and building engaged communities, I believe great content thrives at the intersection of aesthetic taste and measurable execution.
                </p>
              </div>

              {/* Handwritten annotation */}
              <div className="mt-6 flex items-center gap-3">
                <span className="font-script text-xl text-clay">
                  ~ always storytelling, always learning ~
                </span>
              </div>
            </div>

            {/* Action Bar & Resume Download */}
            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-ink-900/10 pt-6">
              {hasResumeFile && (
                <a
                  href={siteConfig.resume.path}
                  download={siteConfig.resume.filename}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-ink-900 bg-ink-900 px-5 py-2.5 font-sans text-xs font-semibold tracking-wider text-paper-50 uppercase transition-all duration-300 hover:bg-clay hover:border-clay focus:outline-none focus:ring-2 focus:ring-clay"
                >
                  <FileDown className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                  <span>Download Résumé (PDF)</span>
                </a>
              )}

              <a
                href={siteConfig.contact.whatsapp.getLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-900/20 bg-paper-200/80 px-5 py-2.5 font-sans text-xs font-semibold tracking-wider text-ink-800 uppercase transition-all duration-300 hover:border-ink-900 hover:bg-paper-50 focus:outline-none focus:ring-2 focus:ring-ink-900"
              >
                Discuss a Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}