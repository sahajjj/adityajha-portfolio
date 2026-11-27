"use client";

import React, { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { GalleryItem } from "@/content/gallery";

interface LightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newItem: GalleryItem) => void;
}

export function Lightbox({
  item,
  items,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const currentIndex = item ? items.findIndex((i) => i.id === item.id) : -1;
  const total = items.length;

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      onNavigate(items[currentIndex - 1]);
    } else {
      onNavigate(items[items.length - 1]);
    }
  }, [currentIndex, items, onNavigate]);

  const handleNext = useCallback(() => {
    if (currentIndex < items.length - 1) {
      onNavigate(items[currentIndex + 1]);
    } else {
      onNavigate(items[0]);
    }
  }, [currentIndex, items, onNavigate]);

  // Keyboard navigation & Esc handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
    touchStartX.current = null;
  };

  if (!isOpen || !item) return null;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`View ${item.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/95 backdrop-blur-md p-4 md:p-8 animate-fadeIn"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top action bar */}
      <div className="absolute top-4 inset-x-4 md:inset-x-8 z-10 flex items-center justify-between border-b border-paper-100/10 pb-3 text-paper-100">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest uppercase text-sand">
            {item.figNumber}
          </span>
          <span className="text-paper-100/40">•</span>
          <span className="font-mono text-xs text-paper-100/70">
            {currentIndex + 1} / {total}
          </span>
        </div>

        <button
          ref={closeBtnRef}
          onClick={onClose}
          aria-label="Close lightbox"
          className="rounded-full border border-paper-100/20 p-2 text-paper-100 transition-colors hover:bg-paper-100/10 focus:outline-none focus:ring-2 focus:ring-clay"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous photograph"
        className="absolute left-2 md:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-paper-100/20 bg-ink-900/60 text-paper-100 backdrop-blur-sm transition-all hover:bg-paper-100/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-clay"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next photograph"
        className="absolute right-2 md:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-paper-100/20 bg-ink-900/60 text-paper-100 backdrop-blur-sm transition-all hover:bg-paper-100/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-clay"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Center Image and Caption layout */}
      <div className="flex max-h-[88vh] max-w-5xl flex-col items-center justify-center gap-4">
        <div className="relative max-h-[68vh] w-auto overflow-hidden rounded-sm border border-paper-100/15 shadow-2xl">
          <Image
            src={item.src}
            alt={item.alt}
            width={1200}
            height={1600}
            className="max-h-[68vh] w-auto object-contain"
            priority
          />
        </div>

        {/* Editorial Details & Caption */}
        <div className="max-w-2xl text-center text-paper-100 px-4">
          <div className="flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sand/30 bg-sand/10 px-2.5 py-0.5 font-mono text-[11px] text-sand uppercase tracking-wider">
              <Tag className="h-3 w-3" />
              {item.category}
            </span>
            {item.brand && (
              <span className="rounded-full border border-clay/40 bg-clay/10 px-2.5 py-0.5 font-mono text-[11px] text-clay-light uppercase tracking-wider">
                Collab: {item.brand}
              </span>
            )}
          </div>
          <h3 className="mt-2 font-serif text-xl font-medium tracking-wide text-paper-50 md:text-2xl">
            {item.title}
          </h3>
          <p className="mt-1 font-sans text-xs text-paper-200/80 md:text-sm">
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
}