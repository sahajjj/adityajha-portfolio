"use client";

import React, { useEffect, useState } from "react";
import { TrendingUp, Award, ShoppingBag, Eye, Sparkles } from "lucide-react";
import { statsData } from "@/content/stats";

interface StatsScreenProps {
  inView?: boolean;
}

export function StatsScreen({ inView = true }: StatsScreenProps) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<{ views: number; sales: number; brands: number }>({
    views: 0,
    sales: 0,
    brands: 0,
  });

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCounts({ views: 500, sales: 90, brands: 4 });
      setHasAnimated(true);
      return;
    }

    if (!hasAnimated) {
      setHasAnimated(true);
      const duration = 1200;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - (1 - progress) * (1 - progress);

        setCounts({
          views: Math.floor(ease * 500),
          sales: Math.floor(ease * 90),
          brands: Math.floor(ease * 4),
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCounts({ views: 500, sales: 90, brands: 4 });
        }
      };

      requestAnimationFrame(animate);
    }
  }, [inView, hasAnimated]);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950 p-4 text-paper-50 select-none">
      {/* Top Header Card */}
      <div className="rounded-xl border border-paper-100/20 bg-paper-100/10 p-3 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-clay-light uppercase">
            <span className="h-2 w-2 rounded-full bg-clay animate-pulse" />
            Verified Reach
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 font-mono text-[9px] text-emerald-300 font-semibold">
            <TrendingUp className="h-3 w-3" />
            100% Organic
          </span>
        </div>
        <h4 className="mt-1 font-serif text-base font-semibold tracking-tight text-paper-50">
          Creator Performance Studio
        </h4>
      </div>

      {/* 4 Crisp, High-Contrast Metrics Cards */}
      <div className="grid grid-cols-2 gap-2 my-1.5">
        {/* Stat 1: 1M+ */}
        <div className="rounded-xl border border-clay/40 bg-ink-900/95 p-3 shadow-md">
          <div className="flex items-center justify-between">
            <Eye className="h-3.5 w-3.5 text-clay" />
            <span className="font-mono text-[9px] text-paper-200/70 uppercase">Reels</span>
          </div>
          <div className="mt-1 font-serif text-2xl font-bold tracking-tight text-clay-light">
            1M+
          </div>
          <p className="mt-0.5 font-mono text-[9px] font-semibold tracking-wide text-paper-100 uppercase">
            Organic Views
          </p>
        </div>

        {/* Stat 2: 2–3 YRS */}
        <div className="rounded-xl border border-sand/40 bg-ink-900/95 p-3 shadow-md">
          <div className="flex items-center justify-between">
            <Sparkles className="h-3.5 w-3.5 text-sand" />
            <span className="font-mono text-[9px] text-paper-200/70 uppercase">Experience</span>
          </div>
          <div className="mt-1 font-serif text-2xl font-bold tracking-tight text-paper-50">
            2–3
            <span className="font-mono text-xs text-sand"> YRS</span>
          </div>
          <p className="mt-0.5 font-mono text-[9px] font-semibold tracking-wide text-paper-100 uppercase">
            Content Creation
          </p>
        </div>

        {/* Stat 3: 90% */}
        <div className="rounded-xl border border-olive/50 bg-ink-900/95 p-3 shadow-md">
          <div className="flex items-center justify-between">
            <ShoppingBag className="h-3.5 w-3.5 text-olive-light" />
            <span className="font-mono text-[9px] text-paper-200/70 uppercase">Thrift</span>
          </div>
          <div className="mt-1 font-serif text-2xl font-bold tracking-tight text-olive-light">
            {counts.sales}%
          </div>
          <p className="mt-0.5 font-mono text-[9px] font-semibold tracking-wide text-paper-100 uppercase">
            Inventory Sold
          </p>
        </div>

        {/* Stat 4: 4 BRANDS */}
        <div className="rounded-xl border border-sand/40 bg-ink-900/95 p-3 shadow-md">
          <div className="flex items-center justify-between">
            <Award className="h-3.5 w-3.5 text-sand" />
            <span className="font-mono text-[9px] text-paper-200/70 uppercase">Collabs</span>
          </div>
          <div className="mt-1 font-serif text-2xl font-bold tracking-tight text-sand">
            {counts.brands}
            <span className="font-mono text-xs text-paper-200"> NAMES</span>
          </div>
          <p className="mt-0.5 font-mono text-[9px] font-semibold tracking-wide text-paper-100 uppercase">
            Partner Brands
          </p>
        </div>
      </div>

      {/* Brand Partner Ticker Strip */}
      <div className="rounded-xl border border-paper-100/15 bg-ink-900/90 p-2.5 text-center">
        <p className="font-mono text-[9px] tracking-widest text-clay-light uppercase font-bold">
          SUGANDA • MINOFIT • CULTURE7 • 19WENGE
        </p>
        <p className="mt-0.5 font-sans text-[10px] text-paper-200/80">
          Tailored social campaigns &amp; creative storytelling
        </p>
      </div>
    </div>
  );
}