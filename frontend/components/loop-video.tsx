"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  className?: string;
  /** Poster / first-frame fallback while video loads */
  poster?: string;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Mute looping “gif-like” video — autoplays in view, pauses out of view */
export function LoopVideo({ src, className = "", poster }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          if (prefersReducedMotion()) return;
          video.muted = true;
          void video.play().catch(() => {});
        } else {
          video.pause();
          // Reset loop clip so re-entry feels like a gif restart
          try {
            video.currentTime = 0;
          } catch {
            /* ignore seek errors before metadata */
          }
        }
      },
      { threshold: [0, 0.4, 0.5, 1] },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
