"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

type Props = {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * Premium text wordmark — Fraunces + solid teal accent dot.
 * No orb, no orbits, no wave underlines.
 */
export function BrandLogo({ href = "/", size = "md", className = "" }: Props) {
  const { t } = useI18n();
  const text =
    size === "lg"
      ? "text-[1.65rem] leading-none md:text-3xl"
      : size === "sm"
        ? "text-base leading-none"
        : "text-xl leading-none md:text-[1.35rem]";
  const dot =
    size === "lg" ? "h-2 w-2" : size === "sm" ? "h-1.5 w-1.5" : "h-[7px] w-[7px]";

  const inner = (
    <span
      className={`inline-flex items-center justify-center gap-1.5 ${className}`}
    >
      <span
        className={`font-display font-semibold tracking-[-0.03em] text-ink ${text}`}
      >
        {t("brand")}
      </span>
      <span
        className={`brand-accent-dot ${dot} shrink-0 rounded-full bg-aqua`}
        aria-hidden
      />
    </span>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="relative z-10 inline-flex" aria-label={t("brand")}>
      {inner}
    </Link>
  );
}
