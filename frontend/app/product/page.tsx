"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader }
import { VideoSlot } from "@/components/site-header";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";
import { IconStar, IconShield, IconTruck, IconWave, IconChevronDown, IconCheck } from "@/components/icons";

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
const UPSELL_PRICE = 89;

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left font-semibold text-ink"
      >
        {title}
        <IconChevronDown className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="text-ink-soft text-sm leading-relaxed whitespace-pre-wrap">{children}</div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { t, locale } = useI18n();
  const { addItem } = useCart();
  const [active, setActive] = useState(0);
  const [color, setColor] = useState<"white" | "blue">("white");
  const [qty, setQty] = useState(1);
  const [upsellAdded, setUpsellAdded] = useState(false);

  const colorLabel = color === "white" ? t("colorWhite") : t("colorBlue");
  const mainImage = useMemo(
    () => (color === "white" ? "/images/pod-white.webp" : "/images/pod-blue.webp"),
    [color]
  );

  function add() {
    addItem({
      sku: color === "white" ? "ULTRA-POD-KIT-WHITE" : "ULTRA-POD-KIT-BLUE",
      name: `Podsmile Pod · ${colorLabel}`,
      price: PRICE,
      quantity: qty,
      image: mainImage,
      color: colorLabel,
    });
    
    if (upsellAdded) {
      addItem({
        sku: "TABLETS-REFILL-60",
        name: t("upsellTitle"),
        price: UPSELL_PRICE,
        quantity: qty,
        image: "/images/tablets.webp",
      });
    }
  }

  return (
    <main className="min-h-[100svh] pb-16 bg-[#fcfcfc]">
      <SiteHeader solid />
      
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-8 md:grid-cols-[1.2fr_1fr] md:px-8 md:py-12">
        {/* Left: Sticky Gallery */}
        <div className="md:sticky md:top-24 self-start">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-white shadow-sm border border-ink/5">
            <Image
              src={active === 0 ? mainImage : GALLERY[active]}
              alt="Podsmile pod"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {GALLERY.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                  active === i ? "border-aqua" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col">
          {/* Reviews & Title */}
          <div className="flex items-center gap-2 text-gold mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => <IconStar key={i} className="h-4 w-4" />)}
            </div>
            <span className="text-sm font-medium text-ink-soft">{t("reviewsCount")}</span>
          </div>
          
          <h1 className="font-display text-4xl text-ink md:text-5xl leading-tight">{t("brand")}™ Ultrasonic Cleaner</h1>
          
          <p className="mt-4 text-lg text-ink-mute leading-relaxed">{t("heroTitle")}</p>

          {/* Price */}
          <div className="mt-6 flex items-end gap-3">
            <span className="text-4xl font-bold text-ink">{formatAed(PRICE)}</span>
            <span className="text-xl text-ink-mute line-through mb-1">{formatAed(COMPARE)}</span>
            <span className="mb-2 text-xs font-bold uppercase tracking-wider text-aqua bg-aqua/10 px-2 py-1 rounded-md ml-2">Sale</span>
          </div>

          {/* Color Selector */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-ink">{t("colorsTitle")}</span>
              <span className="text-sm text-ink-mute">{colorLabel}</span>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => { setColor("white"); setActive(0); }}
                className={`h-14 w-14 rounded-full border-2 p-1 transition-all ${color === "white" ? "border-aqua" : "border-transparent"}`}
              >
                <div className="h-full w-full rounded-full bg-[#f4f4f4] shadow-inner border border-black/5" />
              </button>
              <button
                type="button"
                onClick={() => { setColor("blue"); setActive(0); }}
                className={`h-14 w-14 rounded-full border-2 p-1 transition-all ${color === "blue" ? "border-aqua" : "border-transparent"}`}
              >
                <div className="h-full w-full rounded-full bg-[#d0e3eb] shadow-inner border border-black/5" />
              </button>
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-8">
            <span className="text-sm font-semibold text-ink block mb-3">{t("qty")}</span>
            <div className="flex items-center border border-ink/20 rounded-full w-32 h-12">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="flex-1 text-xl font-light hover:text-aqua transition-colors">-</button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button type="button" onClick={() => setQty(Math.min(10, qty + 1))} className="flex-1 text-xl font-light hover:text-aqua transition-colors">+</button>
            </div>
          </div>

          {/* Upsell Box (High AOV) */}
          <div className={`mt-8 rounded-2xl border-2 p-4 transition-all ${upsellAdded ? "border-aqua bg-aqua/5" : "border-ink/10 bg-white"}`}>
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
                <Image src="/images/tablets.webp" alt="Tablets" fill className="object-cover" sizes="64px" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-ink text-sm md:text-base">{t("upsellTitle")}</h4>
                <p className="text-xs text-ink-mute mt-1">{t("upsellDesc")}</p>
                <p className="text-sm font-bold text-aqua mt-1">{t("upsellPrice")}</p>
              </div>
              <button
                type="button"
                onClick={() => setUpsellAdded(!upsellAdded)}
                className={`flex h-10 w-24 items-center justify-center rounded-full text-sm font-bold transition-all ${
                  upsellAdded ? "bg-aqua text-white" : "bg-ink/5 text-ink hover:bg-ink/10"
                }`}
              >
                {upsellAdded ? (
                  <span className="flex items-center gap-1"><IconCheck className="h-4 w-4" /> {t("upsellAdded")}</span>
                ) : (
                  t("upsellAdd")
                )}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={add}
              className="w-full rounded-full bg-ink py-4 text-lg font-bold text-white shadow-lg shadow-ink/20 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {t("addToCart")}
            </button>
            <Link
              href="/checkout"
              onClick={add}
              className="flex w-full items-center justify-center rounded-full bg-aqua py-4 text-lg font-bold text-white shadow-lg shadow-aqua/30 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {t("buyCod")}
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 grid grid-cols-3 gap-2 border-y border-ink/10 py-6">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aqua/10 text-aqua">
                <IconTruck className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold text-ink-soft">{t("freeShipping")}</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aqua/10 text-aqua">
                <IconShield className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold text-ink-soft">{t("warranty")}</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aqua/10 text-aqua">
                <IconWave className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold text-ink-soft">{t("guarantee")}</span>
            </div>
          </div>

          {/* Accordions */}
          <div className="mt-4">
            <Accordion title={t("accDetails")} defaultOpen>
              {t("accDetailsBody")}
            </Accordion>
            <Accordion title={t("accShipping")}>
              {t("accShippingBody")}
            </Accordion>
            <Accordion title={t("accFaq")}>
              {t("accFaqBody")}
            </Accordion>
          </div>

        </div>
      </div>
    </main>
  );
}
