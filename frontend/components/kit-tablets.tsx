"use client";

import Image from "next/image";
import { SonicWaves } from "@/components/sonic-waves";

type Props = {
  className?: string;
  sizes?: string;
};

/** Kit section tablets cutout with branded fizzy / mist motion */
export function KitTablets({
  className = "",
  sizes = "320px",
}: Props) {
  return (
    <div
      className={`kit-tablets relative aspect-square max-w-xs overflow-hidden rounded-[1.25rem] shadow-soft sm:max-w-sm sm:rounded-[1.4rem] ${className}`}
    >
      <div className="kit-tablets-glow pointer-events-none absolute inset-0" aria-hidden />
      <SonicWaves className="kit-tablets-rings opacity-70" />
      <div className="kit-fizzy pointer-events-none absolute inset-0" aria-hidden>
        <span className="kit-bubble kit-bubble-a" />
        <span className="kit-bubble kit-bubble-b" />
        <span className="kit-bubble kit-bubble-c" />
        <span className="kit-bubble kit-bubble-d" />
        <span className="kit-bubble kit-bubble-e" />
        <span className="kit-bubble kit-bubble-f" />
        <span className="kit-bubble kit-bubble-g" />
        <span className="kit-mist kit-mist-1" />
        <span className="kit-mist kit-mist-2" />
        <span className="kit-sparkle kit-sparkle-1" />
        <span className="kit-sparkle kit-sparkle-2" />
        <span className="kit-sparkle kit-sparkle-3" />
      </div>
      <Image
        src="/images/kit-tablets.webp"
        alt="Podsmile cleaning tablets"
        fill
        className="object-contain object-center p-4 drop-shadow-[0_16px_28px_rgba(12,31,28,0.16)] sm:p-5"
        sizes={sizes}
      />
    </div>
  );
}
