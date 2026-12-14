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
    size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const text =
    size === "lg"
      ? "text-3xl md:text-4xl"
      : size === "sm"
        ? "text-lg"
        : "text-xl md:text-2xl";

  const inner = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`brand-mark relative shrink-0 ${mark}`} aria-hidden>
        <span className="brand-mark-orbit" />
        <span className="brand-dot brand-dot-1" />
        <span className="brand-dot brand-dot-2" />
        <span className="brand-dot brand-dot-3" />
        <span className="brand-dot brand-dot-4" />
        <span className="brand-dot brand-dot-5" />
        <span className="brand-dot brand-dot-6" />
        <span className="brand-dot brand-dot-7" />
        <span className="brand-dot brand-dot-8" />
      </span>
      <span className={`font-display font-semibold tracking-tight text-ink ${text}`}>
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
