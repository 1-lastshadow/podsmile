"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { VideoSlot } from "@/components/video-slot";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

const GALLERY = [
  "/images/pod-white.webp",
  "/images/pod-blue.webp",
  "/images/pod-tank.webp",
  "/images/step-drop.webp",
  "/images/lifestyle.webp",
  "/images/tablets.webp",
];

const PRICE = 249;
const COMPARE = 349;

export default function ProductPage() {
  const { t, locale } = useI18n();
  const { addItem } = useCart();
  const [active, setActive] = useState(0);
  const [color, setColor] = useState<"white" | "blue">("white");
  const [qty, setQty] = useState(1);

  const colorLabel = color === "white" ? t("colorWhite") : t("colorBlue");
  const mainImage = useMemo(
    () => (color === "white" ? "/images/pod-white.webp" : "/images/pod-blue.webp"),
    [color]
  );

  function add() {
    addItem({
      sku: color === "white" ? "ULTRA-POD-KIT-WHITE" : "ULTRA-POD-KIT-BLUE",
      name: `Iasoonic Pod · ${colorLabel}`,
      price: PRICE,
      quantity: qty,
      image: mainImage,
      color: colorLabel,
    });
  }

  return (
    <main className="min-h-[100svh] pb-16">
      <SiteHeader solid />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2 md:px-8 md:py-14">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-[1.6rem] bg-white shadow-lift">
            <Image
              src={active === 0 ? mainImage : GALLERY[active]}
              alt="Iasoonic pod"
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {GALLERY.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                className={`relative aspect-square overflow-hidden rounded-xl border ${
                  active === i ? "border-aqua" : "border-ink/10"
                }`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
          <VideoSlot className="mt-6" label={locale === "ar" ? "فيديو المنتج" : "Product video"} />
        </div>

        {/* Buy box */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-aqua">
            {t("productBadge")}
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">{t("brand")}</h1>
          <p className="mt-3 text-ink-mute">{t("heroTitle")}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-aqua-deep">{formatAed(PRICE)}</span>
            <span className="text-ink-mute line-through">{formatAed(COMPARE)}</span>
          </div>
          <p className="mt-2 text-sm text-ink-mute">
            {t("freeShipping")} · {t("riskFree")}
          </p>

          <div className="mt-8">
            <p className="text-sm font-medium text-ink-soft">{t("colorsTitle")}</p>
            <div className="mt-3 flex gap-3">
              {(
                [
                  ["white", t("colorWhite"), "/images/pod-white.webp"],
                  ["blue", t("colorBlue"), "/images/pod-blue.webp"],
                ] as const
              ).map(([id, label, img]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setColor(id);
                    setActive(0);
                  }}
                  className={`overflow-hidden rounded-2xl border p-2 ${
                    color === id ? "border-aqua" : "border-ink/10"
                  }`}
                >
                  <div className="relative h-16 w-16">
                    <Image src={img} alt={label} fill className="object-cover rounded-xl" sizes="64px" />
                  </div>
                  <p className="mt-1 text-center text-[11px] text-ink-mute">{label}</p>
                </button>
              ))}
            </div>
          </div>

          <label className="mt-6 block text-sm font-medium text-ink-soft">
            {t("qty")}
            <input
              type="number"
              min={1}
              max={10}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value) || 1)}
              className="mt-2 w-24 rounded-xl border border-ink/10 bg-white px-3 py-2"
            />
          </label>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={add}
              className="rounded-full bg-aqua px-7 py-3.5 text-sm font-semibold text-white hover:bg-aqua-deep"
            >
              {t("addToCart")}
            </button>
            <Link
              href="/checkout"
              onClick={add}
              className="rounded-full bg-ink px-7 py-3.5 text-center text-sm font-semibold text-pearl"
            >
              {t("buyCod")}
            </Link>
          </div>

          <div className="mt-10 space-y-4 border-t border-ink/10 pt-8 text-sm text-ink-mute">
            <p>{t("techBody")}</p>
            <ul className="space-y-2 text-ink-soft">
              {(locale === "ar"
                ? ["خزان ستانلس", "دورة ~5 دقائق", "مناسب للتقويم والريتينر", "الدفع عند الاستلام"]
                : [
                    "Stainless steel tank",
                    "~5 minute cycle",
                    "Safe for aligners & retainers",
                    "Cash on delivery UAE",
                  ]
              ).map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="text-aqua">✓</span> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* PDP how + FAQ lite */}
      <section className="border-t border-ink/8 bg-white/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <h2 className="font-display text-3xl text-ink">{t("howTitle")}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <VideoSlot />
            <div className="relative aspect-video overflow-hidden rounded-[1.25rem]">
              <Image src="/images/step-drop.webp" alt="" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
