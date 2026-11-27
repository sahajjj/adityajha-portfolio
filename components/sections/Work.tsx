"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Maximize2, Tag, Filter } from "lucide-react";
import {
  galleryItems,
  galleryCategories,
  GalleryCategory,
  GalleryItem,
} from "@/content/gallery";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

export function Work() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="work"
      className="relative w-full border-t border-ink-900/10 bg-paper-100 px-4 py-24 md:py-32"
      aria-label="Selected Photography & Visual Works"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between border-b border-ink-900/15 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-clay uppercase">
                Section 04 // Visual Archive
              </span>
              <span className="text-ink-400">/</span>
              <span className="font-mono text-xs text-ink-500 uppercase">
                Selected Work
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-900 md:text-5xl">
              FRAMES IN PRINT &amp; LIGHT.
            </h2>
          </div>
          <p className="mt-4 font-mono text-xs tracking-widest text-ink-500 uppercase md:mt-0">
            EDITORIAL MASONRY // {galleryItems.length} SELECTED FRAMES
          </p>
        </div>

        {/* Quiet Filter UI */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-ink-900/10 pb-6">
          <div className="mr-2 flex items-center gap-1.5 font-mono text-xs text-ink-500 uppercase">
            <Filter className="h-3.5 w-3.5" />
            <span>Filter:</span>
          </div>

          {galleryCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full px-3.5 py-1 font-mono text-xs tracking-wider transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-ink-900",
                  isSelected
                    ? "bg-ink-900 text-paper-50 font-semibold shadow-xs"
                    : "bg-paper-200/80 text-ink-600 hover:bg-paper-300 hover:text-ink-900"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Masonry Grid with Mixed Proportions */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => {
            const isTall = item.aspectRatio === "tall";
            const isLandscape = item.aspectRatio === "landscape";

            return (
              <div
                key={item.id}
                onClick={() => setActiveLightboxItem(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveLightboxItem(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open photo lightbox: ${item.title}`}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-sm border border-ink-900/15 bg-paper-200 transition-all duration-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-clay",
                  isLandscape && "sm:col-span-2"
                )}
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    isTall
                      ? "aspect-[3/4] md:aspect-[2/3]"
                      : isLandscape
                      ? "aspect-[16/9]"
                      : "aspect-[4/5]"
                  )}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Editorial Hover / Touch static scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100" />

                  {/* Figure tag in top corner */}
                  <div className="absolute top-3 left-3 z-10 rounded-xs bg-ink-950/80 px-2 py-0.5 font-mono text-[9px] tracking-widest text-sand uppercase backdrop-blur-xs">
                    {item.figNumber}
                  </div>

                  {/* Expand icon */}
                  <div className="absolute top-3 right-3 z-10 hidden rounded-full bg-paper-100/20 p-1.5 text-paper-100 backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 sm:block">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>

                  {/* Details Overlay */}
                  <div className="absolute bottom-0 inset-x-0 z-10 p-4 text-paper-50 transition-transform duration-300 sm:translate-y-2 sm:group-hover:translate-y-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] tracking-wider text-sand uppercase">
                        {item.category}
                      </span>
                      {item.brand && (
                        <>
                          <span className="text-paper-100/40">•</span>
                          <span className="font-mono text-[10px] text-clay-light uppercase">
                            {item.brand}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-paper-50">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 font-sans text-xs text-paper-200/80">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote on editorial archive */}
        <div className="mt-12 text-center">
          <p className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            Click any frame to inspect full-screen high-resolution study
          </p>
        </div>
      </div>

      {/* Accessible Lightbox Component */}
      <Lightbox
        item={activeLightboxItem}
        items={filteredItems}
        isOpen={Boolean(activeLightboxItem)}
        onClose={() => setActiveLightboxItem(null)}
        onNavigate={(newItem) => setActiveLightboxItem(newItem)}
      />
    </section>
  );
}