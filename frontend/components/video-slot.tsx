"use client";

import { useI18n } from "@/lib/i18n";

type Props = {
  /** Global slot number — tell me “video in slot N” */
  slot: number;
  label?: string;
  className?: string;
};

/** Empty numbered video placeholder — upload later by slot # */
export function VideoSlot({ slot, label, className = "" }: Props) {
  const { t } = useI18n();
  return (
    <div
      id={`video-slot-${slot}`}
      data-video-slot={slot}
      className={`relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[1.25rem] border border-dashed border-ink/20 bg-ink/[0.04] ${className}`}
    >
      <div className="absolute start-3 top-3 z-10 flex items-center gap-2">
        <span className="rounded-full bg-aqua px-3 py-1 text-xs font-bold tracking-wide text-white shadow-md shadow-aqua/30">
          SLOT {slot}
        </span>
      </div>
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
    </div>
  );
}
