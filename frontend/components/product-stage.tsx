"use client";

import Image from "next/image";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Floating 3D product stage — visible on mobile + desktop */
export function ProductStage({
  src,
  alt = "Podsmile pod",
  className = "",
  sizes = "(max-width: 768px) 80vw, 420px",
  priority,
}: Props) {
  return (
    <div className={`product-stage relative mx-auto w-full max-w-sm ${className}`}>
      <div className="product-glow absolute inset-[8%] rounded-full opacity-90" />
      <div className="pulse-ring relative mx-auto aspect-square w-[88%]">
        <div className="product-stage-card animate-float-3d relative h-full w-full overflow-hidden rounded-[1.75rem] bg-white/50 ring-1 ring-white/70">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes={sizes}
            priority={priority}
          />
        </div>
      </div>
    </div>
  );
}
