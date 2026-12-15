"use client";

import { useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n";

/** Central map — add `/videos/slot-N.mp4` when a file is uploaded for that slot */
const VIDEO_SLOTS: Record<number, string> = {
  4: "/videos/slot-4.mp4",
  5: "/videos/slot-5.mp4",
  6: "/videos/slot-6.mp4",
  7: "/videos/slot-7.mp4",
};

type Props = {
  /** Global slot number — tell me “video in slot N” */
  slot: number;
  label?: string;
  className?: string;
  /** Optional override; defaults to VIDEO_SLOTS[slot] when set */
  src?: string;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Numbered video slot — plays file when mapped, otherwise shows placeholder */
export function VideoSlot({ slot, label, className = "", src }: Props) {
  const { t } = useI18n();
  const videoSrc = src ?? VIDEO_SLOTS[slot];
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video || !videoSrc) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          if (prefersReducedMotion()) return;
          // Start muted for autoplay policy; do not remute if user unmuted via controls.
          void video.play().catch(() => {
            video.muted = true;
            void video.play().catch(() => {});
          });
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.4, 0.5, 1] },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [videoSrc]);

  return (
    <div
      ref={containerRef}
      id={`video-slot-${slot}`}
      data-video-slot={slot}
      className={`relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[1.25rem] border border-dashed border-ink/20 bg-ink/[0.04] ${className}`}
    >
      <div className="absolute start-3 top-3 z-10 flex items-center gap-2">
        <span className="rounded-full bg-aqua px-3 py-1 text-xs font-bold tracking-wide text-white shadow-md shadow-aqua/30">
          SLOT {slot}
        </span>
      </div>
      {videoSrc ? (
        <video
          ref={videoRef}
          key={videoSrc}
          src={videoSrc}
          controls
          playsInline
          muted
          preload="none"
          className="h-full w-full object-cover"
        >
          <track kind="captions" />
        </video>
      ) : (
        <div className="flex flex-col items-center gap-2.5 px-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-white/85 text-ink shadow-soft sm:h-14 sm:w-14">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7L8 5z" />
            </svg>
          </span>
          <p className="text-lg font-bold text-aqua sm:text-xl">#{slot}</p>
          <p className="max-w-[16rem] text-[11px] font-medium uppercase tracking-[0.14em] text-ink-mute sm:text-xs">
            {label || t("videoPlaceholder")}
          </p>
        </div>
      )}
    </div>
  );
}
