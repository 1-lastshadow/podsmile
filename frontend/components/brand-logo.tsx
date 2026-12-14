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
        {/* Ultrasonic wave mark */}
        <svg viewBox="0 0 40 40" className="h-full w-full p-[18%]" fill="none">
          <circle cx="20" cy="20" r="3.2" className="fill-aqua" />
          <path
            className="brand-wave brand-wave-a stroke-aqua"
            d="M12 20c0-4.4 3.6-8 8-8s8 3.6 8 8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="brand-wave brand-wave-b stroke-aqua-bright"
            d="M8 20c0-6.6 5.4-12 12-12s12 5.4 12 12"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            className="brand-wave brand-wave-c stroke-gold"
            d="M4.5 20c0-8.6 7-15.5 15.5-15.5S35.5 11.4 35.5 20"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="relative inline-flex flex-col items-start leading-none">
        <span className={`font-display font-semibold tracking-tight text-ink ${text}`}>
          {t("brand")}
        </span>
        <svg
          className="brand-word-waves mt-1 w-full text-aqua"
          viewBox="0 0 88 8"
          fill="none"
          aria-hidden
        >
          <path
            className="brand-wave brand-wave-a"
            d="M1 4c6-4 12 4 18 0s12 4 18 0 12 4 18 0 12 4 18 0 12 4 14 0"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            className="brand-wave brand-wave-b"
            d="M1 6.5c6-3 12 3 18 0s12 3 18 0 12 3 18 0 12 3 18 0 12 3 14 0"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>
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
