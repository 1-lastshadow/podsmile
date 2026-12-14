"use client";

import Image from "next/image";
import { SonicWaves } from "@/components/sonic-waves";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Cutout / product shots sit on sonic stage; lifestyle keeps cover crop */
  fit?: "contain" | "cover";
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
}: Props) {
  const mode = fit ?? (CUTOUT_HINT.test(src) ? "contain" : "cover");

  return (
    <div className={`product-stage relative mx-auto w-full min-w-0 max-w-sm ${className}`}>
      <div className="product-glow absolute inset-[6%] rounded-full opacity-95" />
      {/* Full width of parent — no asymmetric 92% inset that fights centering */}
      <div className="pulse-ring relative mx-auto aspect-square w-full min-w-0 overflow-hidden">
        <div
          className={`product-stage-card animate-float-3d relative h-full w-full overflow-hidden rounded-[1.75rem] ring-1 ring-white/80 ${
            mode === "contain"
              ? "bg-gradient-to-b from-white via-[#f3fffc] to-[#dff7f1]"
              : "bg-white/60"
          }`}
        >
          <SonicWaves />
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
