"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Tag, CheckCircle2, ShoppingBag, Volume2, VolumeX, Play } from "lucide-react";
import { experienceData } from "@/content/experience";
import { brandsData } from "@/content/brands";

export function Experience() {
  const monkVideoRef = useRef<HTMLVideoElement>(null);
  const [isMonkMuted, setIsMonkMuted] = useState(true);
  const [isMonkPlaying, setIsMonkPlaying] = useState(true);
  return (
    <section
      id="experience"
      className="relative w-full border-t border-ink-900/10 bg-paper-100 px-4 py-24 md:py-32"
      aria-label="Professional Experience and Journey"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between border-b border-ink-900/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-clay uppercase">
                Section 02 // Trajectory
              </span>
              <span className="text-ink-400">/</span>
              <span className="font-mono text-xs text-ink-500 uppercase">
                Digital Curriculum Vitae
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 md:text-5xl">
              EXPERIENCE &amp; EXECUTION.
            </h2>
          </div>
          <p className="mt-4 font-mono text-xs tracking-widest text-ink-500 uppercase md:mt-0">
            LEADERSHIP • CREATION • BRANDS • COMMERCE
          </p>
        </div>

        {/* Timeline Entries with Varied Editorial Compositions */}
        <div className="mt-16 space-y-20 md:space-y-28">
          {/* ENTRY 01: UX Club, VIT Bhopal */}
          <article className="relative grid grid-cols-1 items-start gap-8 border-b border-ink-900/10 pb-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <span className="font-mono text-4xl font-light text-ink-300 md:text-5xl">
                01
              </span>
              <div className="mt-2 inline-block rounded-xs border border-ink-900/15 bg-paper-200 px-2.5 py-0.5 font-mono text-[11px] text-ink-700 uppercase">
                Campus Leadership
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="font-serif text-2xl font-medium text-ink-900 md:text-3xl">
                Media Team Lead
              </h3>
              <p className="mt-1 font-mono text-sm tracking-wide text-clay font-medium">
                UX Club, VIT Bhopal
              </p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-ink-600 md:text-base">
                Led media team activities and coordinated visual content across club events and university initiatives, elevating institutional brand presence.
              </p>

              <ul className="mt-6 space-y-3 font-sans text-sm text-ink-700">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Led media team activities and coordinated content for club events and initiatives.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Managed social media promotions, posters and creative content.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Collaborated with team members to build engaging content and strengthen the club&rsquo;s online presence.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <div className="overflow-hidden rounded-sm border border-ink-900/10 bg-paper-200 shadow-xs">
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/ux-club-logo.jpg"
                    alt="UX Club Media Lead editorial visual"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 font-mono text-[10px] text-ink-500 uppercase tracking-widest text-center">
                  Fig. 01 // UX Club Campus Media
                </div>
              </div>
            </div>
          </article>

          {/* ENTRY 02: Personal Instagram, @9adtya */}
          <article className="relative grid grid-cols-1 items-start gap-8 border-b border-ink-900/10 pb-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <span className="font-mono text-4xl font-light text-ink-300 md:text-5xl">
                02
              </span>
              <div className="mt-2 inline-block rounded-xs border border-clay/30 bg-clay/10 px-2.5 py-0.5 font-mono text-[11px] text-clay font-medium uppercase">
                2–3 Years Active
              </div>
              <div className="mt-2 text-xs font-mono text-ink-500">
                1M+ Views
              </div>
            </div>

            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-medium text-ink-900 md:text-3xl">
                  Instagram Content Creator
                </h3>
                <a
                  href="https://instagram.com/9adtya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-clay hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@9adtya</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="mt-1 font-mono text-sm tracking-wide text-ink-600">
                Personal Instagram · Short-Form Fashion &amp; Lifestyle
              </p>

              <ul className="mt-6 space-y-3 font-sans text-sm text-ink-700">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Created short-form video; multiple Reels crossed <strong>1M+ views organically</strong>.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Experimented with trending formats, hooks, storytelling, captions and content styles to improve reach.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Developed an understanding of Instagram trends, audience behaviour and engagement.</span>
                </li>
              </ul>

              {/* Instagram Showcase Grid with links out */}
              <div className="mt-8 rounded-sm border border-ink-900/10 bg-paper-200/50 p-4">
                <div className="flex items-center justify-between pb-3 border-b border-ink-900/10">
                  <span className="font-mono text-xs font-semibold tracking-wider text-ink-800 uppercase">
                    Instagram Showcase // @9adtya
                  </span>
                  <span className="font-mono text-[10px] text-ink-500">
                    Organic Reels &amp; Editorial Frames
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { src: "/images/reel-707k.jpg", label: "Viral Trend // Aujla Hook", views: "707K Views" },
                    { src: "/images/reel-87k.jpg", label: "Aesthetic Portrait // Style", views: "87.4K Views" },
                    { src: "/images/reel-15k.png", label: "Night Mood // Narrative", views: "15.7K Views" },
                    { src: "/images/reel-suganda.jpg", label: "Suganda Skincare // Ad", views: "2.7K Views" },
                  ].map((post, idx) => (
                    <a
                      key={idx}
                      href="https://instagram.com/9adtya"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block overflow-hidden rounded-xs border border-ink-900/15 bg-paper-300"
                    >
                      <div className="relative aspect-[4/5] w-full">
                        <Image
                          src={post.src}
                          alt={post.label}
                          fill
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-ink-950/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center text-paper-50 font-mono text-[10px]">
                          View on IG ↗
                        </div>
                      </div>
                      <div className="p-2 bg-paper-100 text-center">
                        <p className="font-serif text-[11px] font-medium text-ink-900 truncate">
                          {post.label}
                        </p>
                        <p className="font-mono text-[9px] text-clay">
                          {post.views}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* ENTRY 03: Brand Collaborations & Promotional Content */}
          <article className="relative grid grid-cols-1 items-start gap-8 border-b border-ink-900/10 pb-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <span className="font-mono text-4xl font-light text-ink-300 md:text-5xl">
                03
              </span>
              <div className="mt-2 inline-block rounded-xs border border-olive/30 bg-olive/10 px-2.5 py-0.5 font-mono text-[11px] text-olive font-medium uppercase">
                4 Brand Partners
              </div>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-serif text-2xl font-medium text-ink-900 md:text-3xl">
                Brand Collaborations &amp; Promotional Content
              </h3>
              <p className="mt-1 font-mono text-sm tracking-wide text-clay font-medium">
                Suganda · Minofit · Culture7 · 19wenge
              </p>

              <ul className="mt-6 space-y-3 font-sans text-sm text-ink-700">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Created promotional ads and social content; built brand-focused creatives for products and promotional messages.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Adapted storytelling to each brand&rsquo;s identity, tone, and customer touchpoints.</span>
                </li>
              </ul>

              {/* 4 Brand Slots with wordmark logo placeholders and creatives slot */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {brandsData.map((brand) => (
                  <div
                    key={brand.id}
                    className="flex flex-col justify-between rounded-sm border border-ink-900/15 bg-paper-50 p-4 shadow-xs"
                  >
                    <div>
                      {/* Logo slot */}
                      <div className="flex h-16 w-full items-center justify-center rounded-xs border border-ink-900/10 bg-paper-100 p-2">
                        {brand.logoPath ? (
                          <div className="relative h-10 w-full">
                            <Image
                              src={brand.logoPath}
                              alt={`${brand.name} logo wordmark`}
                              fill
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          <span className="font-serif text-sm font-bold tracking-widest text-ink-900">
                            {brand.logoText}
                          </span>
                        )}
                      </div>

                      <div className="mt-3">
                        <span className="font-mono text-[10px] tracking-wider text-clay uppercase">
                          {brand.category}
                        </span>
                        <h4 className="font-serif text-base font-semibold text-ink-900">
                          {brand.name}
                        </h4>
                        <p className="mt-1 font-sans text-xs text-ink-600">
                          {brand.collaborationScope}
                        </p>
                      </div>
                    </div>

                    {/* Campaign Creatives Slot */}
                    <div className="mt-4 border-t border-ink-900/10 pt-3">
                      {brand.hasVisuals && brand.creatives.length > 0 ? (
                        <div className="group relative overflow-hidden rounded-xs border border-ink-900/15 bg-paper-200 shadow-xs">
                          <div className="relative aspect-[4/5] w-full">
                            <Image
                              src={brand.creatives[0].src}
                              alt={brand.creatives[0].title}
                              fill
                              sizes="(max-width: 640px) 100vw, 25vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {brand.views && (
                              <div className="absolute top-2 right-2 rounded-full bg-ink-950/80 px-2 py-0.5 font-mono text-[9px] font-semibold text-paper-50 backdrop-blur-xs">
                                {brand.views}
                              </div>
                            )}
                          </div>
                          <p className="p-1.5 text-center font-mono text-[9px] font-medium text-ink-800 bg-paper-100 truncate">
                            {brand.creatives[0].title}
                          </p>
                        </div>
                      ) : (
                        <div className="rounded-xs border border-dashed border-ink-900/20 bg-paper-200/50 p-2 text-center">
                          <p className="font-mono text-[9px] tracking-widest text-ink-500 uppercase">
                            Campaign visuals coming soon
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* ENTRY 04: MONKMENTHRIFT */}
          <article className="relative grid grid-cols-1 items-start gap-8 rounded-sm border-2 border-clay/40 bg-sand-light/40 p-6 md:p-10 lg:grid-cols-12 lg:gap-12 shadow-sm">
            {/* Hanging Label Motif */}
            <div className="absolute -top-3.5 right-8 rounded-xs border border-clay bg-clay px-3 py-0.5 font-mono text-[10px] tracking-widest text-paper-50 uppercase shadow-xs">
              ★ INDEPENDENT VENTURE
            </div>

            <div className="lg:col-span-4">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-4xl font-light text-clay md:text-5xl">
                  04
                </span>
                <span className="font-mono text-xs tracking-wider text-ink-500 uppercase">
                  / Circular Fashion
                </span>
              </div>

              {/* Giant 90% Stat Display as requested */}
              <div className="mt-6 rounded-sm border border-clay/30 bg-paper-100 p-6 text-center shadow-xs">
                <span className="font-serif text-6xl font-bold tracking-tight text-clay md:text-7xl">
                  90%
                </span>
                <p className="mt-1 font-mono text-xs font-semibold tracking-wider text-ink-900 uppercase">
                  Thrift Inventory Sold
                </p>
                <p className="mt-1 font-sans text-xs text-ink-600">
                  Cleared through organic content storytelling
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="https://instagram.com/monkmenthrift"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink-900 bg-ink-900 px-4 py-2.5 font-sans text-xs font-semibold tracking-wider text-paper-50 uppercase transition-all duration-300 hover:bg-clay hover:border-clay"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Visit @monkmenthrift</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl font-medium text-ink-900 md:text-4xl">
                  MONKMENTHRIFT
                </h3>
                <span className="font-mono text-xs text-clay font-medium">
                  Founder · Independent business
                </span>
              </div>

              <p className="mt-2 font-mono text-sm tracking-wide text-ink-600">
                Instagram-Based Pre-Owned Apparel Boutique
              </p>

              <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-ink-700">
                <p>
                  Started and ran an Instagram thrift store selling curated pre-owned clothing. Through distinct aesthetic curation, transparent garment conditions, and targeted short-form reels, the business sold <strong>90% of its clothing inventory</strong>.
                </p>
              </div>

              <ul className="mt-6 space-y-3 font-sans text-sm text-ink-700">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Started and ran an Instagram thrift store selling pre-owned clothing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Sold <strong>90%</strong> of the clothes through organic social content and community trust.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Used social content to attract customers and drive sales without paid advertising.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  <span>Managed product showcasing and customer communication from initial DM inquiries to fulfillment.</span>
                </li>
              </ul>

              {/* Monkmenthrift video showcase */}
              <div className="mt-8 overflow-hidden rounded-sm border border-ink-900/15 bg-ink-950 shadow-md">
                <div
                  className="group relative aspect-[16/10] sm:aspect-[16/9] w-full cursor-pointer bg-ink-950"
                  onClick={() => {
                    if (monkVideoRef.current) {
                      if (isMonkPlaying) {
                        monkVideoRef.current.pause();
                        setIsMonkPlaying(false);
                      } else {
                        monkVideoRef.current.play();
                        setIsMonkPlaying(true);
                      }
                    }
                  }}
                >
                  <video
                    ref={monkVideoRef}
                    src="/videos/monkmenthrift.mp4"
                    autoPlay
                    loop
                    muted={isMonkMuted}
                    playsInline
                    preload="auto"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/20 pointer-events-none" />

                  {/* Top Bar with Mute/Unmute */}
                  <div className="absolute top-3 right-3 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (monkVideoRef.current) {
                          monkVideoRef.current.muted = !isMonkMuted;
                          setIsMonkMuted(!isMonkMuted);
                        }
                      }}
                      className="flex items-center gap-1.5 rounded-full border border-paper-100/25 bg-ink-950/80 px-2.5 py-1 text-paper-50 backdrop-blur-md transition-all hover:bg-clay hover:border-clay"
                      aria-label={isMonkMuted ? "Unmute video" : "Mute video"}
                    >
                      {isMonkMuted ? (
                        <VolumeX className="h-3 w-3 text-paper-200" />
                      ) : (
                        <Volume2 className="h-3 w-3 text-clay-light animate-pulse" />
                      )}
                      <span className="font-mono text-[9px] uppercase font-semibold">
                        {isMonkMuted ? "Sound" : "Live"}
                      </span>
                    </button>
                  </div>

                  {/* Play/Pause Overlay indicator when paused */}
                  {!isMonkPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-ink-950/40 pointer-events-none">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-950/80 text-paper-50 backdrop-blur-md border border-paper-100/25 shadow-lg">
                        <Play className="ml-1 h-5 w-5" />
                      </div>
                    </div>
                  )}

                  {/* Bottom caption bar */}
                  <div className="absolute bottom-0 inset-x-0 p-4 flex items-end justify-between text-paper-100 pointer-events-none">
                    <span className="font-mono text-xs uppercase tracking-widest text-sand font-semibold">
                      FIG. 06 // @MONKMENTHRIFT REEL ARCHIVE
                    </span>
                    <span className="font-mono text-[10px] text-paper-300">
                      Click to {isMonkPlaying ? "pause" : "play"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}