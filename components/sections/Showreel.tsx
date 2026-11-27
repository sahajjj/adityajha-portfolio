"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, AlertCircle, Film, Sparkles, ExternalLink } from "lucide-react";
import { featuredShowreel, videoItems, VideoItem } from "@/content/videos";

export function Showreel() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setVideoError(true));
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section
      id="showreel"
      className="relative w-full border-t border-ink-900/10 bg-ink-950 px-4 py-24 text-paper-100 md:py-32"
      aria-label="Creator Video Showreel and Short-Form Clips"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between border-b border-paper-100/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-clay uppercase">
                Section 05 // Moving Image
              </span>
              <span className="text-paper-100/40">/</span>
              <span className="font-mono text-xs text-sand uppercase">
                Direction &amp; Flow
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-paper-50 md:text-5xl">
              BEYOND THE STILL FRAME.
            </h2>
          </div>
          <p className="mt-4 font-mono text-xs tracking-widest text-paper-100/60 uppercase md:mt-0">
            SHOWREEL &amp; REELS ARCHIVE
          </p>
        </div>

        {/* Featured Cinematic Showreel Player */}
        <div className="mt-12 overflow-hidden rounded-sm border border-paper-100/15 bg-ink-900 shadow-2xl">
          <div className="relative aspect-[16/9] w-full bg-ink-950">
            {videoError ? (
              <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-ink-900/90 text-paper-100">
                <Film className="h-12 w-12 text-sand mb-4 opacity-80" />
                <span className="font-mono text-xs tracking-widest text-clay uppercase">
                  Cinematic Video Placeholder
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-paper-50">
                  {featuredShowreel.title}
                </h3>
                <p className="mt-2 max-w-md font-sans text-xs text-paper-200/80">
                  {featuredShowreel.description}
                </p>
                <div className="mt-6 rounded border border-paper-100/20 bg-ink-950 px-4 py-1.5 font-mono text-xs text-sand">
                  Replace: {featuredShowreel.src}
                </div>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  src={featuredShowreel.src}
                  poster={featuredShowreel.poster}
                  playsInline
                  preload="none"
                  muted={isMuted}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => setVideoError(true)}
                  className="h-full w-full object-cover"
                />

                {/* Video Overlay Scrim & Play Button (when paused) */}
                {!isPlaying && (
                  <div
                    onClick={togglePlay}
                    className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-ink-950/40 p-6 text-center backdrop-blur-[1px] transition-all hover:bg-ink-950/30"
                  >
                    <button
                      aria-label="Play showreel video"
                      className="group flex h-20 w-20 items-center justify-center rounded-full border border-paper-100/30 bg-ink-900/80 text-paper-50 backdrop-blur-md transition-all duration-300 group-hover:scale-110 hover:border-clay hover:bg-clay"
                    >
                      <Play className="ml-1 h-8 w-8 transition-transform group-hover:scale-105" />
                    </button>
                    <span className="mt-4 font-mono text-xs tracking-widest text-sand uppercase">
                      Watch Showreel ({featuredShowreel.duration})
                    </span>
                  </div>
                )}

                {/* Custom Overlay Controls */}
                <div className="absolute bottom-0 inset-x-0 flex items-center justify-between bg-gradient-to-t from-ink-950/90 via-ink-950/40 to-transparent p-4 md:p-6">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="rounded-full border border-paper-100/20 bg-ink-900/80 p-2 text-paper-100 transition-colors hover:bg-paper-100/20 focus:outline-none focus:ring-2 focus:ring-clay"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>

                    <button
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                      className="rounded-full border border-paper-100/20 bg-ink-900/80 p-2 text-paper-100 transition-colors hover:bg-paper-100/20 focus:outline-none focus:ring-2 focus:ring-clay"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>

                    <span className="font-mono text-xs text-paper-100/70 hidden sm:inline">
                      {featuredShowreel.title}
                    </span>
                  </div>

                  <span className="rounded-full border border-clay/30 bg-clay/10 px-3 py-1 font-mono text-[10px] text-clay-light uppercase tracking-wider">
                    {featuredShowreel.category}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Short-form Reels & Video Grid */}
        <div className="mt-16">
          <div className="flex items-center justify-between border-b border-paper-100/10 pb-4">
            <h3 className="font-serif text-xl font-medium text-paper-50 md:text-2xl">
              Short-form Sequences &amp; Campaigns
            </h3>
            <span className="font-mono text-xs text-paper-100/60 uppercase">
              Curated Video Clips
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videoItems.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-paper-100/15 bg-ink-900/80 shadow-md"
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-ink-950">
                  <Image
                    src={item.poster}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Editorial Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-ink-950/20" />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 z-10 flex gap-2">
                    <span className="rounded-xs bg-ink-950/80 px-2 py-0.5 font-mono text-[9px] tracking-widest text-sand uppercase backdrop-blur-xs">
                      {item.category}
                    </span>
                    {item.views && (
                      <span className="rounded-xs bg-clay/90 px-2 py-0.5 font-mono text-[9px] tracking-widest text-paper-50 uppercase">
                        {item.views}
                      </span>
                    )}
                  </div>

                  {/* Center Play Button indicator */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-paper-100/30 bg-ink-900/60 text-paper-100 backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5" />
                    </div>
                  </div>

                  {/* Bottom details */}
                  <div className="absolute bottom-0 inset-x-0 p-4 text-paper-50">
                    {item.brand && (
                      <span className="font-mono text-[10px] text-clay-light uppercase tracking-wider">
                        Brand Partner: {item.brand}
                      </span>
                    )}
                    <h4 className="font-serif text-lg font-medium leading-snug text-paper-50">
                      {item.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 font-sans text-xs text-paper-200/80">
                      {item.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-paper-100/10 pt-2 font-mono text-[10px] text-paper-100/60">
                      <span>{item.duration}</span>
                      <span className="text-sand group-hover:underline">
                        Explore Clip →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}