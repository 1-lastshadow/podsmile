"use client";

import { useI18n } from "@/lib/i18n";

type Props = {
  label?: string;
  className?: string;
};

/** Empty video placeholder — user will upload later */
export function VideoSlot({ label, className = "" }: Props) {
  const { t } = useI18n();
  return (
    <div
      className={`relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[1.25rem] border border-dashed border-ink/20 bg-ink/[0.04] ${className}`}
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 bg-white/80 text-ink shadow-soft">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7L8 5z" />
          </svg>
        </span>
        <p className="max-w-[14rem] text-xs font-medium uppercase tracking-[0.16em] text-ink-mute">
          {label || t("videoPlaceholder")}
        </p>
      </div>
    </div>
  );
}
