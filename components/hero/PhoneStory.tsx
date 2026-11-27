"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Music,
  ArrowDown,
  ChevronRight,
  ShieldCheck,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { siteConfig } from "@/content/site";
import { StatsScreen } from "./StatsScreen";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  {
    num: "01",
    shortTitle: "Introduction",
    title: "The Introduction",
    tagline: "Meet Aditya Jha.",
    body: "Creative, results-driven social media content creator with 2–3 years of Instagram content creation, brand promotions and social commerce.",
    image: "/images/aditya-cafe.jpg",
    alt: "Aditya Jha hero portrait inside smartphone frame",
  },
  {
    num: "02",
    shortTitle: "The Creator",
    title: "The Creator",
    tagline: "Not just content. Creative expression.",
    body: "Exploration of fashion, personal style, tailored silhouettes, and the continuous creator journey through short-form visual storytelling.",
    image: "/images/fashion-01.jpg",
    alt: "Fashion editorial reel showcasing personal style",
  },
  {
    num: "03",
    shortTitle: "The Numbers",
    title: "The Numbers",
    tagline: "Creative work. Real reach.",
    body: "1M+ Organic Reel Views · 2–3 Years of Content Creation · 90% Thrift Inventory Sold · 4 Brand Collaboration Names.",
    image: "",
    alt: "Key performance metrics and organic reach stats",
  },
  {
    num: "04",
    shortTitle: "The Professional",
    title: "The Professional",
    tagline: "Creativity backed by execution.",
    body: "Collaborations with Suganda, Minofit, Culture7 and 19wenge, campus media leadership, and independent circular commerce.",
    image: "/images/brand-campaign-01.jpg",
    alt: "Professional brand campaign collaborative visual",
  },
];

export function PhoneStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const reelVideoRef = useRef<HTMLVideoElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [isReelPlaying, setIsReelPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current || !phoneRef.current) return;

    const { gsap, ScrollTrigger } = getGsap();

    const ctx = gsap.context(() => {
      const screens = gsap.utils.toArray<HTMLElement>(".phone-story-screen");
      const texts = gsap.utils.toArray<HTMLElement>(".phone-story-text");
      const numChapters = CHAPTERS.length;

      // Set initial state
      gsap.set(screens, { autoAlpha: 0, scale: 0.96, y: 15 });
      gsap.set(texts, { autoAlpha: 0, y: 20 });
      gsap.set(screens[0], { autoAlpha: 1, scale: 1, y: 0 });
      gsap.set(texts[0], { autoAlpha: 1, y: 0 });

      // Master scroll timeline with smooth scrub
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${numChapters * 120}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const rawIdx = Math.min(
              Math.floor(self.progress * numChapters),
              numChapters - 1
            );
            setActiveTab(rawIdx);
          },
        },
      });

      // Chain chapter crossfades with equal durations and subtle overlaps
      for (let i = 0; i < numChapters - 1; i++) {
        const next = i + 1;

        tl.to(
          screens[i],
          { autoAlpha: 0, scale: 0.95, y: -15, duration: 0.8, ease: "power2.inOut" },
          `step-${i}`
        )
          .to(
            texts[i],
            { autoAlpha: 0, y: -20, duration: 0.6, ease: "power2.inOut" },
            `step-${i}`
          )
          .to(
            screens[next],
            { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: "power2.inOut" },
            `step-${i}+=0.2`
          )
          .to(
            texts[next],
            { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.inOut" },
            `step-${i}+=0.2`
          );
      }
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    if (!containerRef.current) return;
    const { ScrollTrigger } = getGsap();
    const st = ScrollTrigger.getAll().find((t) => t.trigger === containerRef.current);
    if (st) {
      const targetProgress = index / (CHAPTERS.length - 1);
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const handleSkipIntro = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-paper-100 pt-24 pb-16 md:py-0 select-none"
      aria-label="Interactive introduction story"
    >
      {/* Background Ambient Photo Watermark (subtle, beautiful, keeps text 100% visible) */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-full md:w-1/2 overflow-hidden opacity-[0.06] mix-blend-multiply select-none">
        <Image
          src="/images/aditya-cafe.jpg"
          alt="Aditya Jha ambient background"
          fill
          priority
          className="object-cover object-center grayscale contrast-125"
        />
      </div>

      {/* Editorial Watermark Header */}
      <div className="pointer-events-none absolute inset-x-8 top-20 hidden justify-between font-mono text-[11px] tracking-widest text-ink-500/60 uppercase md:flex">
        <span>VOL. 26 // ISSUE 01</span>
        <span>THE CREATOR PORTFOLIO</span>
        <span>© 2026 ADITYA JHA</span>
      </div>

      {/* Skip Intro button */}
      <div className="absolute right-6 top-20 z-30">
        <button
          onClick={handleSkipIntro}
          className="rounded-full border border-ink-900/20 bg-paper-100/90 px-4 py-1.5 font-mono text-[11px] font-medium tracking-wider text-ink-800 uppercase backdrop-blur-md shadow-xs transition-all hover:bg-ink-900 hover:text-paper-50 focus:outline-none focus:ring-2 focus:ring-clay"
        >
          Skip intro ↓
        </button>
      </div>

      <div className="container mx-auto flex flex-1 flex-col items-center justify-center px-4 py-6 md:flex-row md:gap-14 lg:gap-20">
        {/* Left Side: Chapter Editorial Content */}
        <div className="z-10 order-2 mt-8 w-full max-w-lg text-center md:order-1 md:mt-0 md:text-left">
          {/* Chapter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.num}
                onClick={() => handleTabClick(idx)}
                className={cn(
                  "rounded-full px-3.5 py-1 font-mono text-[11px] tracking-wider transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-ink-900",
                  activeTab === idx
                    ? "bg-ink-900 text-paper-50 font-semibold shadow-xs"
                    : "bg-paper-200/80 text-ink-600 hover:bg-paper-300 hover:text-ink-900"
                )}
              >
                {ch.num} {ch.shortTitle}
              </button>
            ))}
          </div>

          {/* Stacked Chapter Text Cards driven by GSAP */}
          <div className="relative mt-6 min-h-[200px]">
            {CHAPTERS.map((ch, idx) => (
              <div
                key={ch.num}
                className={cn(
                  "phone-story-text",
                  idx === 0 ? "relative" : "absolute inset-0"
                )}
              >
                <span className="font-mono text-xs font-semibold tracking-widest text-clay uppercase">
                  Chapter {ch.num} // Story Arc
                </span>

                <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
                  {ch.title}
                </h1>

                <p className="mt-2 font-serif text-lg italic text-clay lg:text-xl">
                  {ch.tagline}
                </p>

                <p className="mt-4 font-sans text-sm leading-relaxed text-ink-700 sm:text-base">
                  {ch.body}
                </p>
              </div>
            ))}
          </div>

          {/* Action Area: Scroll Hint on Ch 1-3, Explore CTA on Ch 4 */}
          <div className="mt-8 flex items-center justify-center min-h-[44px] md:justify-start">
            {activeTab === 3 ? (
              <button
                onClick={handleSkipIntro}
                className="inline-flex items-center gap-2 rounded-full border border-ink-900 bg-ink-900 px-6 py-2.5 font-mono text-xs font-semibold text-paper-50 shadow-sm transition-all duration-300 hover:bg-clay hover:border-clay hover:shadow-md hover:scale-105"
              >
                <span>Explore Person Behind The Frame</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex items-center gap-2 text-ink-600">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-clay/40 bg-clay/10 text-clay">
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                </span>
                <span className="font-mono text-[11px] tracking-widest uppercase">
                  Smooth scroll to reveal chapters
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Center: Stylised Smartphone Device */}
        <div className="z-20 order-1 flex justify-center md:order-2">
          <div
            ref={phoneRef}
            className="relative h-[590px] w-[295px] sm:h-[640px] sm:w-[320px] md:h-[680px] md:w-[340px] rounded-[50px] border-[10px] border-ink-950 bg-ink-950 p-2.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.45)] ring-1 ring-paper-100/20"
          >
            {/* Device Physical Buttons */}
            <div className="absolute -left-[14px] top-24 h-10 w-1 rounded-l-md bg-ink-800" />
            <div className="absolute -left-[14px] top-38 h-12 w-1 rounded-l-md bg-ink-800" />
            <div className="absolute -left-[14px] top-54 h-12 w-1 rounded-l-md bg-ink-800" />
            <div className="absolute -right-[14px] top-32 h-16 w-1 rounded-r-md bg-ink-800" />

            {/* Inner Phone Screen */}
            <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-ink-950 shadow-inner">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-2.5 inset-x-0 z-40 flex justify-center pointer-events-none">
                <div className="flex h-5 w-28 items-center justify-between rounded-full bg-ink-950/90 px-3 border border-paper-100/10 shadow-sm backdrop-blur-md">
                  <span className="font-mono text-[8px] text-paper-200/80">@9adtya</span>
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-[8px] text-emerald-300">LIVE</span>
                  </span>
                </div>
              </div>

              {/* Status Bar */}
              <div className="absolute top-3 inset-x-4 z-30 flex justify-between font-mono text-[10px] font-semibold text-paper-50 drop-shadow-sm pointer-events-none">
                <span>09:41</span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[9px]">5G</span>
                  <span className="text-[9px]">100%</span>
                </span>
              </div>

              {/* SCREEN 01: Hero / Introduction (Real photo of Aditya in background, unobstructed face, text clear) */}
              <div className="phone-story-screen absolute inset-0 flex flex-col justify-between p-4 pt-12 pb-6 text-paper-50 overflow-hidden">
                {/* Real photo of Aditya in background - focused on top so his face is completely clear */}
                <Image
                  src="/images/aditya-cafe.jpg"
                  alt="Aditya Jha portrait photo"
                  fill
                  sizes="(max-width: 768px) 320px, 340px"
                  priority
                  className="object-cover object-top"
                />
                {/* Balanced gradient: top is clear so Aditya's face and cafe setting are bright & visible */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/30 to-ink-950/15 pointer-events-none" />

                {/* Top Notification Pill */}
                <div className="relative z-10 rounded-xl border border-paper-100/30 bg-ink-950/65 p-2.5 backdrop-blur-md shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 to-rose-500 text-[8px] text-paper-50 font-bold">
                        IG
                      </span>
                      <span className="font-mono text-[9px] font-semibold tracking-wider text-paper-50 uppercase">
                        Instagram • @9adtya
                      </span>
                    </div>
                    <span className="font-mono text-[8px] text-paper-200/80">now</span>
                  </div>
                  <p className="mt-1 font-sans text-[11px] font-medium text-paper-100">
                    🔥 Viral Reel just crossed <strong>1M+ views</strong>!
                  </p>
                </div>

                {/* Lower Editorial Title Block: positioned at the bottom so Aditya's face is 100% visible above */}
                <div className="relative z-10 mt-auto mb-2 text-center rounded-2xl border border-paper-100/25 bg-ink-950/70 p-3.5 backdrop-blur-md shadow-xl">
                  <div className="inline-block rounded-full border border-sand/50 bg-sand/20 px-3 py-0.5 font-mono text-[9px] tracking-widest text-sand uppercase font-bold">
                    CREATOR ARCHIVE 2026
                  </div>

                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-wider text-paper-50 drop-shadow-md">
                    {siteConfig.name}
                  </h2>

                  <p className="mt-0.5 font-mono text-[10px] tracking-widest text-clay-light uppercase font-semibold">
                    {siteConfig.role}
                  </p>

                  <p className="mt-1 font-serif text-xs italic text-paper-100">
                    &ldquo;{siteConfig.tagline}&rdquo;
                  </p>

                  <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                    <span className="rounded-md border border-paper-100/20 bg-ink-900/80 px-2 py-0.5 font-mono text-[8.5px] text-paper-100 font-medium">
                      1M+ Reach
                    </span>
                    <span className="rounded-md border border-paper-100/20 bg-ink-900/80 px-2 py-0.5 font-mono text-[8.5px] text-paper-100 font-medium">
                      4 Brand Collabs
                    </span>
                    <span className="rounded-md border border-paper-100/20 bg-ink-900/80 px-2 py-0.5 font-mono text-[8.5px] text-paper-100 font-medium">
                      Founder
                    </span>
                  </div>
                </div>

                {/* Bottom Swipe Bar */}
                <div className="relative z-10 rounded-full border border-paper-100/25 bg-ink-950/70 py-1 text-center backdrop-blur-md">
                  <span className="font-mono text-[8.5px] tracking-widest text-sand uppercase font-semibold">
                    ✦ Scroll or tap tabs to explore ✦
                  </span>
                </div>
              </div>

              {/* SCREEN 02: The Creator / Real Video Reel */}
              <div
                onClick={() => {
                  if (reelVideoRef.current) {
                    if (isReelPlaying) {
                      reelVideoRef.current.pause();
                      setIsReelPlaying(false);
                    } else {
                      reelVideoRef.current.play();
                      setIsReelPlaying(true);
                    }
                  }
                }}
                className="phone-story-screen absolute inset-0 flex flex-col justify-between p-4 pt-12 pb-7 text-paper-50 cursor-pointer overflow-hidden"
              >
                {/* Real Video of Aditya */}
                <video
                  ref={reelVideoRef}
                  src="/videos/creator-reel.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40 pointer-events-none" />

                {/* Top Bar with Audio Tag & Permanent Muted Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 rounded-full border border-paper-100/20 bg-ink-950/70 px-2.5 py-1 backdrop-blur-md">
                    <Music className="h-3 w-3 text-clay-light animate-spin" />
                    <span className="font-mono text-[9px] text-paper-100 font-medium truncate max-w-[140px]">
                      Original Audio — @9adtya
                    </span>
                  </div>

                  <div className="flex items-center gap-1 rounded-full border border-paper-100/15 bg-ink-950/60 px-2.5 py-1 text-paper-300 backdrop-blur-md">
                    <VolumeX className="h-3 w-3 text-paper-400" />
                    <span className="font-mono text-[8px] uppercase font-medium tracking-wider text-paper-300">
                      Muted
                    </span>
                  </div>
                </div>

                {/* Middle Play/Pause Indicator (shows when paused) */}
                {!isReelPlaying && (
                  <div className="relative z-10 my-auto flex justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-950/70 text-paper-50 backdrop-blur-md border border-paper-100/20 shadow-xl">
                      <Play className="ml-1 h-6 w-6" />
                    </div>
                  </div>
                )}

                {/* Bottom Overlay & Right Engagement Actions */}
                <div className="relative z-10 flex items-end justify-between gap-3 pointer-events-none">
                  <div className="max-w-[210px] space-y-2 pointer-events-auto">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full border border-clay bg-paper-100 p-0.5">
                        <div className="h-full w-full rounded-full bg-ink-900 flex items-center justify-center font-serif text-[10px] font-bold text-clay">
                          AJ
                        </div>
                      </div>
                      <span className="font-sans text-xs font-bold text-paper-50">
                        @9adtya
                      </span>
                      <span className="rounded-full bg-paper-50 px-2 py-0.5 font-sans text-[9px] font-bold text-ink-950">
                        Follow
                      </span>
                    </div>

                    <p className="font-sans text-[11px] leading-snug text-paper-100/90 line-clamp-2">
                      Tailored monochrome silhouettes &amp; proportion studies. Exploring visual hooks and street textures.
                    </p>

                    <div className="flex flex-wrap gap-1 font-mono text-[8.5px] text-clay-light">
                      <span>#Fashion</span>
                      <span>#Menswear</span>
                      <span>#Editorial</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-3 pointer-events-auto">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950/60 backdrop-blur-xs text-rose-400">
                        <Heart className="h-4 w-4 fill-rose-500" />
                      </div>
                      <span className="font-mono text-[8.5px] text-paper-100">54.2K</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950/60 backdrop-blur-xs text-paper-100">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[8.5px] text-paper-100">1,248</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950/60 backdrop-blur-xs text-paper-100">
                        <Share2 className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[8.5px] text-paper-100">12.8K</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950/60 backdrop-blur-xs text-paper-100">
                        <Bookmark className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[8.5px] text-paper-100">8.4K</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SCREEN 03: The Numbers / Verified Stats Studio */}
              <div className="phone-story-screen absolute inset-0 pt-10 pb-6">
                <StatsScreen inView={true} />
              </div>

              {/* SCREEN 04: The Professional / Brand Collaborations Deck */}
              <div className="phone-story-screen absolute inset-0 flex flex-col justify-between p-4 pt-12 pb-7 text-paper-50 bg-ink-950">
                <div className="rounded-xl border border-paper-100/15 bg-ink-900/90 p-3 text-center">
                  <span className="font-mono text-[9px] font-semibold tracking-wider text-clay uppercase">
                    SPONSORED PARTNERSHIPS
                  </span>
                  <h3 className="mt-0.5 font-serif text-base font-semibold text-paper-50">
                    Brand Collaboration Deck
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2 my-2">
                  <div className="relative overflow-hidden rounded-xl border border-paper-100/15 bg-paper-100/5 p-3 text-center">
                    <Image
                      src="/images/brand-suganda.jpg"
                      alt="Suganda campaign"
                      fill
                      className="object-cover opacity-30"
                    />
                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <span className="font-serif text-sm font-bold tracking-widest text-paper-50 drop-shadow-sm">
                        SUGANDA
                      </span>
                      <span className="mt-1 font-mono text-[8.5px] text-clay-light uppercase font-semibold">
                        2.7K · Skincare
                      </span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-paper-100/15 bg-paper-100/5 p-3 text-center">
                    <Image
                      src="/images/brand-minofit.jpg"
                      alt="Minofit campaign"
                      fill
                      className="object-cover opacity-30"
                    />
                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <span className="font-sans text-sm font-extrabold tracking-wider text-paper-50 drop-shadow-sm">
                        MINOFIT
                      </span>
                      <span className="mt-1 font-mono text-[8.5px] text-olive-light uppercase font-semibold">
                        5.3K · Lifestyle
                      </span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-paper-100/15 bg-paper-100/5 p-3 text-center">
                    <Image
                      src="/images/brand-culture7.jpg"
                      alt="Culture7 campaign"
                      fill
                      className="object-cover opacity-30"
                    />
                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <span className="font-sans text-sm font-bold tracking-wider text-paper-50 drop-shadow-sm">
                        CULTURE<span className="text-clay">7</span>
                      </span>
                      <span className="mt-1 font-mono text-[8.5px] text-sand uppercase font-semibold">
                        8.4K · Streetwear
                      </span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-paper-100/15 bg-paper-100/5 p-3 text-center">
                    <Image
                      src="/images/brand-19wenge.jpg"
                      alt="19wenge campaign"
                      fill
                      className="object-cover opacity-30"
                    />
                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <span className="font-serif text-sm font-medium italic text-paper-50 drop-shadow-sm">
                        19wenge
                      </span>
                      <span className="mt-1 font-mono text-[8.5px] text-clay-light uppercase font-semibold">
                        6.8K · Wardrobe
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-clay/30 bg-ink-900/90 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] text-clay uppercase font-semibold">
                    <ShieldCheck className="h-3 w-3" />
                    Campaign Execution
                  </div>
                  <p className="mt-1 font-sans text-[10.5px] text-paper-200/90 leading-tight">
                    Custom short-form promotional reels, native product placement &amp; storytelling adapted to brand voice.
                  </p>
                </div>
              </div>

              {/* Bottom Home Indicator Bar */}
              <div className="absolute bottom-2 inset-x-0 z-40 flex justify-center pointer-events-none">
                <div className="h-1 w-28 rounded-full bg-paper-100/70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}