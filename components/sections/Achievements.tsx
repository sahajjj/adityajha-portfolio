"use client";

import React, { useEffect, useState, useRef } from "react";
import { statsData } from "@/content/stats";

export function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    views: 0,
    sales: 0,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCounts({ views: 500, sales: 90 });
      return;
    }

    const duration = 1400;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - (1 - progress) * (1 - progress);

      setCounts({
        views: Math.floor(ease * 500),
        sales: Math.floor(ease * 90),
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCounts({ views: 500, sales: 90 });
      }
    };

    requestAnimationFrame(animate);
  }, [inView]);

  return (
    <section
      ref={containerRef}
      className="relative w-full border-t border-ink-900/10 bg-ink-950 px-4 py-24 text-paper-100 md:py-32"
      aria-label="Key Achievements and Verified Metrics"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Editorial Subhead */}
        <div className="flex flex-col items-start justify-between border-b border-paper-100/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-clay uppercase">
                Section 03 // Verified Milestones
              </span>
              <span className="text-paper-100/40">/</span>
              <span className="font-mono text-xs text-sand uppercase">
                Zero Fabrications
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-paper-50 md:text-5xl">
              CREATIVE WORK. REAL REACH.
            </h2>
          </div>
          <p className="mt-4 font-mono text-xs tracking-widest text-paper-100/60 uppercase md:mt-0">
            RECORDED FACT SHEET
          </p>
        </div>

        {/* 4 Approved Stats Grid (Strictly as mandated in §8) */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Stat 1: 1M+ */}
          <div className="flex flex-col justify-between rounded-sm border border-paper-100/15 bg-ink-900/70 p-6 md:p-8">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-clay uppercase">
                01 // Organic Reach
              </span>
              <div className="mt-4 font-serif text-5xl font-bold tracking-tight text-paper-50 md:text-6xl">
                1M+
              </div>
            </div>
            <div className="mt-6 border-t border-paper-100/10 pt-4">
              <h3 className="font-sans text-sm font-semibold tracking-wide text-paper-100 uppercase">
                Organic Instagram Reel Views
              </h3>
              <p className="mt-1 font-sans text-xs text-paper-100/70">
                Generated across short-form viral storytelling formats without ad spend.
              </p>
            </div>
          </div>

          {/* Stat 2: 2–3 YEARS */}
          <div className="flex flex-col justify-between rounded-sm border border-paper-100/15 bg-ink-900/70 p-6 md:p-8">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-sand uppercase">
                02 // Dedication
              </span>
              <div className="mt-4 font-serif text-5xl font-bold tracking-tight text-paper-50 md:text-6xl">
                2–3
                <span className="font-mono text-xl font-normal text-sand"> YRS</span>
              </div>
            </div>
            <div className="mt-6 border-t border-paper-100/10 pt-4">
              <h3 className="font-sans text-sm font-semibold tracking-wide text-paper-100 uppercase">
                Content Creation Experience
              </h3>
              <p className="mt-1 font-sans text-xs text-paper-100/70">
                Continuous experimentation with hooks, audience behaviour and visual pacing.
              </p>
            </div>
          </div>

          {/* Stat 3: 90% */}
          <div className="flex flex-col justify-between rounded-sm border border-paper-100/15 bg-ink-900/70 p-6 md:p-8">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-olive-light uppercase">
                03 // Conversion
              </span>
              <div className="mt-4 font-serif text-5xl font-bold tracking-tight text-paper-50 md:text-6xl">
                {counts.sales}%
              </div>
            </div>
            <div className="mt-6 border-t border-paper-100/10 pt-4">
              <h3 className="font-sans text-sm font-semibold tracking-wide text-paper-100 uppercase">
                Clothes Sold Through Monkmenthrift
              </h3>
              <p className="mt-1 font-sans text-xs text-paper-100/70">
                Catalog cleared through organic social content and community building.
              </p>
            </div>
          </div>

          {/* Stat 4: VIT BHOPAL */}
          <div className="flex flex-col justify-between rounded-sm border border-paper-100/15 bg-ink-900/70 p-6 md:p-8">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-clay-light uppercase">
                04 // Responsibility
              </span>
              <div className="mt-4 font-serif text-3xl font-bold tracking-tight text-paper-50 md:text-4xl">
                VIT BHOPAL
              </div>
            </div>
            <div className="mt-6 border-t border-paper-100/10 pt-4">
              <h3 className="font-sans text-sm font-semibold tracking-wide text-paper-100 uppercase">
                Media Team Leadership
              </h3>
              <p className="mt-1 font-sans text-xs text-paper-100/70">
                UX Club visual communications, social promotions, and student team direction.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}