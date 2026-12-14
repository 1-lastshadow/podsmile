"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

type Props = {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function BrandLogo({ href = "/", size = "md", className = "" }: Props) {
  const { t } = useI18n();
  const mark =
    size === "lg" ? "h-10 w-10" : size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const text =
    size === "lg"
      ? "text-2xl md:text-3xl"
      : size === "sm"
        ? "text-base"
        : "text-lg md:text-xl";

  const inner = (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`brand-mark relative shrink-0 ${mark}`} aria-hidden>
        {/* Clean modern mark — soft pod orb, no wave flourishes */}
        <svg viewBox="0 0 40 40" className="h-full w-full p-[22%]" fill="none">
          <circle cx="20" cy="20" r="10" className="fill-aqua/15 stroke-aqua" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="4.5" className="fill-aqua" />
          <circle cx="17.5" cy="17.5" r="1.4" className="fill-white/70" />
        </svg>
      </span>
      <span
        className={`font-display font-semibold tracking-[-0.02em] text-ink ${text}`}
      >
        {t("brand")}
      </span>
    </span>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="relative z-10" aria-label={t("brand")}>
      {inner}
    </Link>
  );
}
