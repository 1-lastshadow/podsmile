"use client";

import Image from "next/image";
import { SonicWaves } from "@/components/sonic-waves";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Cutout / product shots sit on sonic stage; lifestyle keeps cover crop */
  fit?: "contain" | "cover";
  /** Larger hero/gallery frame — full parent width, taller mobile aspect */
  large?: boolean;
};

const CUTOUT_HINT = /pod-white|pod-blue|tablets|appliance/i;

/** Product stage — flat & centered on mobile; soft 3D only from md up */
export function ProductStage({
  src,
  alt = "Podsmile pod",
  className = "",
  sizes = "(max-width: 768px) 92vw, 420px",
  priority,
  fit,
  large = false,
}: Props) {
  const mode = fit ?? (CUTOUT_HINT.test(src) ? "contain" : "cover");

  return (
    <div
      className={cn(
        "product-stage relative mx-auto w-full min-w-0",
        large ? "max-w-none" : "max-w-sm",
        className
      )}
    >
      <div
        className={cn(
          "product-glow absolute rounded-full opacity-95",
          large ? "inset-[2%] md:inset-[4%]" : "inset-[6%]"
        )}
      />
      <div
        className={cn(
          "pulse-ring relative mx-auto w-full min-w-0 overflow-hidden",
          large ? "aspect-[4/5] sm:aspect-[5/6] md:aspect-[6/7] lg:aspect-square" : "aspect-square"
        )}
      >
        <div
          className={cn(
            "product-stage-card relative h-full w-full overflow-hidden ring-1 ring-white/80",
            large ? "rounded-2xl md:rounded-[1.5rem]" : "rounded-[1.75rem]",
            mode === "contain" && "animate-float-3d",
            mode === "contain"
              ? "bg-gradient-to-b from-white via-[#f3fffc] to-[#dff7f1]"
              : "bg-gradient-to-b from-[#f7fffc] via-[#eefaf7] to-[#dff5ef]"
          )}
        >
          {mode === "contain" ? <SonicWaves /> : null}
          <Image
            src={src}
            alt={alt}
            fill
            className={
              mode === "contain"
                ? "object-contain object-center p-5 drop-shadow-[0_18px_30px_rgba(12,31,28,0.18)]"
                : "object-cover object-center"
            }
            sizes={sizes}
            priority={priority}
          />
        </div>
      </div>
    </div>
  );
}
