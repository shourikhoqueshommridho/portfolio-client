/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

interface SmartImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

/** Uses the real asset when it exists, otherwise falls back to a designed placeholder. */
export function SmartImage({
  src,
  fallbackSrc,
  alt,
  className = "",
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
      }}
    />
  );
}
