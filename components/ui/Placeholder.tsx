"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorialImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
  expectedPath?: string;
  aspectClass?: string;
  containerClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackLabel,
  expectedPath,
  aspectClass,
  containerClassName,
  className,
  ...props
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  const displayExpected = expectedPath || (typeof src === "string" ? src : "asset");

  if (hasError) {
    return (
      <div
        className={cn(
          "relative flex flex-col items-center justify-center border border-ink-600/30 bg-paper-200/90 p-6 text-center text-ink-700 select-none",
          aspectClass,
          containerClassName
        )}
      >
        <ImageOff className="mb-2 h-6 w-6 text-ink-500 opacity-60" />
        <span className="font-mono text-[10px] tracking-widest text-ink-500 uppercase">
          Asset Placeholder
        </span>
        <p className="mt-1 font-serif text-sm font-medium text-ink-800">
          {fallbackLabel || alt}
        </p>
        <span className="mt-3 inline-block rounded border border-ink-400/40 bg-paper-100 px-2 py-0.5 font-mono text-[11px] text-clay">
          Replace: {displayExpected}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", aspectClass, containerClassName)}>
      <Image
        src={src}
        alt={alt}
        className={cn("transition-transform duration-700 ease-out", className)}
        onError={() => setHasError(true)}
        {...props}
      />
    </div>
  );
}