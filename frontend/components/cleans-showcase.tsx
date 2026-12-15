"use client";

import { useEffect, useRef, useState } from "react";
import { IconCheck } from "@/components/icons";
import { ProductStage } from "@/components/product-stage";
import { Reveal } from "@/components/reveal";
import { VideoSlot } from "@/components/video-slot";
import { useI18n } from "@/lib/i18n";

type Props = {
  items: string[];
  productSrc?: string;
};

const GERMS = [
  { top: "8%", left: "6%", size: 72, delay: "0s", drift: "germ-drift" },
  { top: "18%", left: "78%", size: 56, delay: "0.6s", drift: "germ-drift-alt" },
  { top: "42%", left: "88%", size: 88, delay: "1.1s", drift: "germ-drift" },
  { top: "68%", left: "4%", size: 64, delay: "0.3s", drift: "germ-drift-alt" },
  { top: "74%", left: "72%", size: 48, delay: "1.4s", drift: "germ-drift" },
  { top: "32%", left: "12%", size: 40, delay: "0.9s", drift: "germ-drift-alt" },
  { top: "12%", left: "48%", size: 36, delay: "1.7s", drift: "germ-drift" },
  { top: "55%", left: "42%", size: 52, delay: "0.4s", drift: "germ-drift-alt" },
];

const SPARKLES = [
  { top: "18%", left: "22%", delay: "0s" },
  { top: "28%", left: "78%", delay: "0.8s" },
  { top: "62%", left: "18%", delay: "1.4s" },
  { top: "70%", left: "72%", delay: "0.4s" },
  { top: "44%", left: "86%", delay: "1.1s" },
];

/** Premium scroll-storytelling block for “What can Podsmile clean?” */
export function CleansShowcase({ items, productSrc = "/images/pod-white.webp" }: Props) {
  const { t, locale } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const [germsFade, setGermsFade] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setGermsFade(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const ratio = entry.intersectionRatio;
        // Fade germs as the block becomes more in view / user scrolls through
        if (ratio >= 0.35) setGermsFade(true);
      },
      { threshold: [0.15, 0.35, 0.55, 0.75] }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="cleans-showcase relative min-w-0 overflow-x-hidden px-4 py-12 md:px-8 md:py-20"
    >
      {/* Decorative germs — blurry, fade on scroll */}
      <div
        className={`cleans-germs pointer-events-none absolute inset-0 z-0 ${germsFade ? "germs-fade" : ""}`}
        aria-hidden="true"
      >
        {GERMS.map((g, i) => (
          <span
            key={i}
            className={`cleans-germ ${g.drift}`}
            style={{
              top: g.top,
              left: g.left,
              width: g.size,
              height: g.size,
              animationDelay: g.delay,
            }}
          />
        ))}
        <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 600" fill="none">
          <circle cx="60" cy="120" r="14" fill="rgba(13,143,127,0.35)" />
          <circle cx="340" cy="90" r="10" fill="rgba(45,212,191,0.4)" />
          <ellipse cx="320" cy="380" rx="18" ry="12" fill="rgba(13,143,127,0.28)" />
          <circle cx="80" cy="420" r="11" fill="rgba(45,212,191,0.32)" />
          <ellipse cx="200" cy="80" rx="9" ry="14" fill="rgba(13,143,127,0.22)" />
          <circle cx="180" cy="500" r="8" fill="rgba(45,212,191,0.3)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl min-w-0">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-4xl lg:text-5xl">
              {t("cleansTitle")}
            </h2>
            <p className="mt-3 text-sm text-ink-mute sm:text-base">{t("cleansBody")}</p>
          </div>
        </Reveal>

        {/* Hero product stage */}
        <Reveal delay={80}>
          <div className="relative mx-auto mt-8 w-full max-w-md min-w-0 sm:mt-10 md:mt-12 md:max-w-lg">
            {SPARKLES.map((s, i) => (
              <span
                key={i}
                className="cleans-sparkle"
                style={{ top: s.top, left: s.left, animationDelay: s.delay }}
                aria-hidden="true"
              />
            ))}
            <div className="shine-stage relative">
              <ProductStage
                src={productSrc}
                fit="contain"
                className="max-w-none"
                sizes="(max-width:768px) 88vw, 480px"
                alt={locale === "ar" ? "بودسمايل بود" : "Podsmile pod"}
              />
              <span className="shine-sweep" aria-hidden="true" />
            </div>
          </div>
        </Reveal>

        {/* Clean list — 2-col chips mobile, card grid md+ */}
        <Reveal delay={140}>
          <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-3 md:mt-12 md:grid-cols-3 md:gap-4">
            {items.map((item, i) => (
              <li
                key={item}
                className="cleans-chip group flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/75 px-3 py-3 shadow-soft backdrop-blur-sm transition duration-300 hover:border-aqua/25 hover:bg-white hover:shadow-lift sm:gap-3 sm:px-4 sm:py-3.5"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-aqua/10 text-aqua transition group-hover:bg-aqua/15 sm:h-9 sm:w-9">
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="min-w-0 text-start text-xs font-medium leading-snug text-ink-soft sm:text-sm">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200}>
          <VideoSlot
            slot={4}
            className="mt-8 w-full shadow-lift sm:mt-10 sm:rounded-[1.6rem]"
            label={locale === "ar" ? "٤ · فيديو المنتج" : "4 · Product video"}
          />
        </Reveal>
      </div>
    </section>
  );
}
