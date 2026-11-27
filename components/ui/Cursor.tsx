"use client";

import React, { useEffect, useState } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailerPos, setTrailerPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringLink, setIsHoveringLink] = useState(false);
  const [isTouchOrReduced, setIsTouchOrReduced] = useState(true);

  useEffect(() => {
    // Only enable custom cursor on fine pointer desktop devices with no reduced motion
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isFinePointer || prefersReduced) {
      setIsTouchOrReduced(true);
      return;
    }
    setIsTouchOrReduced(false);

    let animationFrameId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPosition({ x: targetX, y: targetY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const clickable = target?.closest("a, button, [role='button'], input, textarea, select");
      setIsHoveringLink(Boolean(clickable));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const updateTrailer = () => {
      // Smooth lerp for outer cursor ring
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setTrailerPos({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(updateTrailer);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    animationFrameId = requestAnimationFrame(updateTrailer);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (isTouchOrReduced || !isVisible) return null;

  return (
    <>
      {/* Precision inner dot */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-900 transition-transform duration-100 ease-out"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${isHoveringLink ? 0 : 1})`,
        }}
      />
      {/* Editorial outer ring */}
      <div
        className={`pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink-800 transition-all duration-300 ease-out ${
          isHoveringLink
            ? "h-11 w-11 bg-ink-900/10 border-clay backdrop-blur-[0.5px] scale-110"
            : "h-7 w-7 opacity-70"
        }`}
        style={{
          transform: `translate3d(${trailerPos.x}px, ${trailerPos.y}px, 0)`,
        }}
      />
    </>
  );
}