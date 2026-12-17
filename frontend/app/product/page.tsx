"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  IconCheck,
  IconChevronDown,
  IconShield,
  IconSpark,
  IconStar,
  IconTruck,
  IconWave,
} from "@/components/icons";
import { CleansShowcase } from "@/components/cleans-showcase";
import { KitTablets } from "@/components/kit-tablets";
import { LoopVideo } from "@/components/loop-video";
import { ProductStage } from "@/components/product-stage";
import { SiteHeader } from "@/components/site-header";
import { StickyCodBar } from "@/components/sticky-cod-bar";
import { VideoSlot } from "@/components/video-slot";
import { useCart } from "@/lib/cart";
import { DOCTORS } from "@/lib/doctors";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

/** Main product gallery — problem/solution first, then lifestyle color photos */
const GALLERY = [
  "/images/gallery-problem-solution-1.jpg",
  "/images/gallery-problem-solution-2.jpg",
  "/images/gallery-lifestyle-open.jpg", // white product
  "/images/gallery-lifestyle-duo.jpg", // sky blue (foreground) + white
];

/** Gallery indices linked to finish swatches (among the 4 lifestyle/PS photos) */
const GALLERY_BY_COLOR = {
  white: 2, // gallery-lifestyle-open — all-white pod
  blue: 3, // gallery-lifestyle-duo — sky blue pod in foreground
} as const;

const PRICE = 249;
const COMPARE = 349;
const UPSELL_PRICE = 89;

const CLEANS_EN = [
  "Clear aligners",
  "Retainers (clear & Hawley)",
  "Night / bite guards",
  "Mouthguards",
  "Compact denture pieces",
  "Toothbrush heads",
];
const CLEANS_AR = [
  "تقويم شفاف",
  "ريتينر (شفاف وهولي)",
  "واقي ليل / عضّة",
  "واقي أسنان",
  "قطع طقم أسنان صغيرة",
  "رؤوس فرشاة أسنان",
];

const FAQS = [
  {
    qEn: "What's wrong with just using a tablet?",
    qAr: "ما المشكلة في استخدام القرص وحده؟",
    aEn: "A tablet alone is like toothpaste without a brush — surface only. Ultrasonic cavitation reaches crevices brushing and soaking miss.",
    aAr: "القرص وحده مثل المعجون بلا فرشاة — سطح فقط. التجويف فوق الصوتي يصل إلى الشقوق التي يفوتها النقع والفرشاة.",
  },
  {
    qEn: "Can't I just clean with a toothbrush?",
    qAr: "ألا يكفي التنظيف بفرشاة الأسنان؟",
    aEn: "Toothbrushes can scratch clear appliances, leaving haze. Ultrasonic cleaning is non-abrasive.",
    aAr: "الفرشاة قد تخدش الأجهزة الشفافة وتترك ضباباً. التنظيف فوق الصوتي غير كاشط.",
  },
  {
    qEn: "Will it damage my appliance?",
    qAr: "هل يتلف جهازي؟",
    aEn: "No — micro-bubbles clean gently across plastic and metal retainers without reshaping.",
    aAr: "لا — الفقاعات الدقيقة تنظّف بلطف البلاستيك والمعدن دون تغيير الشكل.",
  },
  {
    qEn: "Does it clean Invisalign-style trays?",
    qAr: "هل ينظّف تقويم إنفزلاين؟",
    aEn: "Yes — designed for clear aligners, retainers, and night guards used across the UAE.",
    aAr: "نعم — مصمم للتقويم الشفاف والريتينر وواقي الليل المستخدم في الإمارات.",
  },
  {
    qEn: "Can I clean two appliances at once?",
    qAr: "هل يمكن تنظيف جهازين معاً؟",
    aEn: "Yes — the tank fits paired trays or a retainer set in one cycle.",
    aAr: "نعم — الخزان يتسع لزوج من الطوابق أو طقم ريتينر في دورة واحدة.",
  },
  {
    qEn: "How do I pay?",
    qAr: "كيف أدفع؟",
    aEn: "Cash on delivery across the UAE. Inspect on arrival, then pay the courier.",
    aAr: "الدفع عند الاستلام في كل الإمارات. افحص عند الوصول ثم ادفع للمندوب.",
  },
];

const REVIEWS = [
  {
    nameEn: "Sara M. · Dubai Marina",
    nameAr: "سارة م. · دبي مارينا",
    textEn:
      "My trays looked cloudy after a week. One cycle and they looked new again. COD made trying it easy.",
    textAr:
      "تقويمي كان غائماً بعد أسبوع. دورة واحدة وأصبح كأنه جديد. الدفع عند الاستلام سهّل التجربة.",
  },
  {
    nameEn: "Omar K. · JLT",
    nameAr: "عمر ك. · جي إل تي",
    textEn: "Night guard smell is gone. Compact for my bathroom — runs quietly.",
    textAr: "رائحة واقي الليل اختفت. حجم مناسب للحمام ويعمل بهدوء.",
  },
  {
    nameEn: "Layla H. · Abu Dhabi",
    nameAr: "ليلى ح. · أبوظبي",
    textEn: "Fast delivery and paying on delivery felt safe.",
    textAr: "التوصيل سريع والدفع عند الاستلام شعرت أنه آمن.",
  },
];

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left font-semibold text-ink"
      >
        {title}
        <IconChevronDown
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">{children}</div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { t, locale } = useI18n();
  const { addItem, openCheckout } = useCart();
  const [active, setActive] = useState(0);
  const [color, setColor] = useState<"white" | "blue">("white");
  const [qty, setQty] = useState(1);
  const [upsellAdded, setUpsellAdded] = useState(false);
  const cleans = locale === "ar" ? CLEANS_AR : CLEANS_EN;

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

  function buyNow() {
    add();
    openCheckout();
  }

  return (
    <main className="min-h-[100svh] overflow-x-hidden pb-32 md:pb-16">
      <SiteHeader solid />

      {/* BUY BOX — large gallery + refined finish selector (cutouts stay for cart, not gallery) */}
      <div className="mx-auto grid w-full max-w-7xl gap-7 overflow-x-hidden px-4 py-5 md:grid-cols-[1.35fr_1fr] md:gap-10 md:overflow-visible md:px-8 md:py-10 lg:gap-14">
        <div className="relative w-full min-w-0 self-start md:sticky md:top-24">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#f4fffb] via-[#eaf8f4] to-[#d9f2eb]/ring-1 ring-aqua/10 md:rounded-[1.35rem]">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(45,212,191,0.28) 0%, rgba(45,212,191,0.08) 45%, transparent 72%)",
              }}
              aria-hidden
            />
            <ProductStage
              src={GALLERY[active]}
              fit="cover"
              large
              className="relative z-[1] w-full max-w-none p-1.5 sm:p-2 md:p-2.5"
              sizes="(max-width: 768px) 100vw, 58vw"
              priority
              alt={`${t("brand")} ultrasonic cleaner gallery`}
            />
          </div>

          <div className="mt-3 grid w-full min-w-0 grid-cols-4 gap-2 sm:mt-3.5 sm:gap-2.5">
            {GALLERY.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Gallery image ${i + 1}`}
                aria-pressed={active === i}
                className={`relative aspect-square w-full min-w-0 overflow-hidden rounded-xl border-2 bg-gradient-to-b from-white to-[#e8f7f3] p-0.5 transition-all ${
                  active === i
                    ? "border-aqua shadow-soft ring-2 ring-aqua/30"
                    : "border-ink/8 opacity-85 hover:opacity-100"
                }`}
              >
                <span className="relative block h-full w-full overflow-hidden rounded-[0.65rem]">
                  <Image
                    src={src}
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 22vw, 120px"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="mb-2.5 flex min-w-0 flex-wrap items-center gap-2 text-gold sm:mb-3">
            <div className="flex shrink-0">
              {[...Array(5)].map((_, i) => (
                <IconStar key={i} className="h-4 w-4" />
              ))}
            </div>
            <span className="min-w-0 text-sm font-medium text-ink-soft">{t("reviewsCount")}</span>
          </div>

          <h1 className="break-words text-balance font-display text-[1.65rem] leading-[1.15] tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            {t("brand")}™ Ultrasonic Cleaner
          </h1>
          <p className="mt-2.5 break-words text-[0.95rem] leading-relaxed text-ink-mute sm:mt-3 sm:text-base md:text-lg">
            {t("heroTitle")}
          </p>

          <div className="mt-4 flex flex-wrap items-end gap-2 sm:mt-5 sm:gap-3">
            <span className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{formatAed(PRICE)}</span>
            <span className="mb-1 text-lg text-ink-mute line-through sm:text-xl">
              {formatAed(COMPARE)}
            </span>
            <span className="mb-1.5 rounded-md bg-aqua/10 px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-aqua">
              Sale
            </span>
          </div>

          <div className="mt-6 min-w-0 border-t border-ink/8 pt-6 sm:mt-7 sm:pt-7">
            <div className="mb-3 flex min-w-0 items-center justify-between gap-3">
              <span className="shrink-0 text-sm font-semibold tracking-wide text-ink">{t("colorsTitle")}</span>
              <span className="min-w-0 truncate text-sm text-ink-mute">{colorLabel}</span>
            </div>
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setColor("white");
                  setActive(GALLERY_BY_COLOR.white);
                }}
                aria-label={t("colorWhite")}
                aria-pressed={color === "white"}
                className={`relative h-12 w-12 rounded-full border-2 p-1 transition-all sm:h-14 sm:w-14 ${
                  color === "white" ? "border-aqua ring-2 ring-aqua/25" : "border-ink/10 hover:border-ink/25"
                }`}
              >
                <div className="h-full w-full rounded-full border border-black/5 bg-[#f4f4f4] shadow-inner" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setColor("blue");
                  setActive(GALLERY_BY_COLOR.blue);
                }}
                aria-label={t("colorBlue")}
                aria-pressed={color === "blue"}
                className={`relative h-12 w-12 rounded-full border-2 p-1 transition-all sm:h-14 sm:w-14 ${
                  color === "blue" ? "border-aqua ring-2 ring-aqua/25" : "border-ink/10 hover:border-ink/25"
                }`}
              >
                <div className="h-full w-full rounded-full border border-black/5 bg-[#d0e3eb] shadow-inner" />
              </button>
              <div className="relative ms-1 hidden h-14 w-14 overflow-hidden rounded-xl bg-gradient-to-b from-white to-[#e8f7f3] ring-1 ring-ink/8 sm:block">
                <Image
                  src={mainImage}
                  alt=""
                  fill
                  className="object-contain object-center p-1.5"
                  sizes="56px"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-7">
            <span className="mb-2.5 block text-sm font-semibold tracking-wide text-ink">{t("qty")}</span>
            <div className="flex h-11 w-32 items-center rounded-full border border-ink/15 bg-white shadow-soft sm:h-12">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="flex-1 text-xl font-light transition-colors hover:text-aqua"
              >
                -
              </button>
              <span className="w-10 text-center font-semibold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty(Math.min(10, qty + 1))}
                className="flex-1 text-xl font-light transition-colors hover:text-aqua"
              >
                +
              </button>
            </div>
          </div>

          <div
            className={`mt-5 rounded-2xl border p-3.5 transition-all sm:mt-6 sm:p-4 ${
              upsellAdded ? "border-aqua bg-aqua/5 shadow-soft" : "border-ink/10 bg-white/90"
            }`}
          >
            <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-4">
              <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl sm:h-16 sm:w-16">
                <Image src="/images/tablets.webp" alt="Tablets" fill className="object-cover" sizes="64px" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-ink md:text-base">{t("upsellTitle")}</h4>
                <p className="mt-1 text-xs text-ink-mute">{t("upsellDesc")}</p>
                <p className="mt-1 text-sm font-bold text-aqua">{t("upsellPrice")}</p>
              </div>
              <button
                type="button"
                onClick={() => setUpsellAdded(!upsellAdded)}
                className={`flex h-11 w-full items-center justify-center rounded-full text-sm font-bold transition-all sm:h-10 sm:w-24 sm:shrink-0 ${
                  upsellAdded ? "bg-aqua text-white" : "bg-ink/5 text-ink"
                }`}
              >
                {upsellAdded ? (
                  <span className="flex items-center gap-1">
                    <IconCheck className="h-4 w-4" /> {t("upsellAdded")}
                  </span>
                ) : (
                  t("upsellAdd")
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={buyNow}
              className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-aqua-bright to-aqua-deep py-4 text-base font-bold text-white shadow-lg shadow-aqua/40 transition-transform active:scale-[0.98] sm:text-lg"
            >
              {t("buyCod")}
            </button>
            <button
              type="button"
              onClick={add}
              className="w-full rounded-full border border-ink/15 bg-white py-3.5 text-base font-bold text-ink shadow-soft transition-transform active:scale-[0.98] sm:text-lg"
            >
              {t("addToCart")}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-2 border-y border-ink/10 py-6">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aqua/10 text-aqua">
                <IconTruck className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold text-ink-soft">{t("freeShipping")}</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aqua/10 text-aqua">
                <IconShield className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold text-ink-soft">{t("warranty")}</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aqua/10 text-aqua">
                <IconWave className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold text-ink-soft">{t("guarantee")}</span>
            </div>
          </div>

          <div className="mt-4">
            <Accordion title={t("accDetails")} defaultOpen>
              {t("accDetailsBody")}
            </Accordion>
            <Accordion title={t("accShipping")}>{t("accShippingBody")}</Accordion>
            <Accordion title={t("accFaq")}>{t("accFaqBody")}</Accordion>
          </div>
        </div>
      </div>

      {/* Product video — high on page (slot 4) */}
      <section className="section-pad pt-2 sm:pt-4">
        <VideoSlot
          slot={4}
          className="w-full shadow-lift sm:rounded-[1.6rem]"
          label={locale === "ar" ? "فيديو المنتج" : "Product video"}
        />
      </section>

      {/* Trust strip */}
      <section className="border-y border-ink/8 bg-white/70">
        <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto px-4 py-5 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-8 md:py-8">
          {[
            [IconWave, t("trust1")],
            [IconTruck, t("trust2")],
            [IconShield, t("trust3")],
            [IconSpark, t("trust4")],
          ].map(([Icon, label], i) => {
            const I = Icon as typeof IconWave;
            return (
              <div
                key={i}
                className="flex min-w-[70%] shrink-0 items-center gap-3 rounded-2xl bg-aqua/5 px-4 py-3 text-sm font-medium text-ink-soft sm:min-w-[45%] md:min-w-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-aqua shadow-soft">
                  <I />
                </span>
                <span>{label as string}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Problem / solution */}
      <section className="section-pad">
        <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-5xl">{t("problemTitle")}</h2>
        <p className="mt-3 max-w-2xl text-sm text-ink-mute sm:mt-4 sm:text-base">{t("problemBody")}</p>
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          {[
            [t("problem"), t("problemText")],
            [t("solution"), t("solutionText")],
            [t("result"), t("resultText")],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-aqua/20 bg-white/60 p-4 shadow-soft sm:p-5">
              <h3 className="font-display text-lg text-ink sm:text-xl">{title}</h3>
              <p className="mt-2 text-sm text-ink-mute">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What it cleans — premium motion showcase */}
      <CleansShowcase items={cleans} productSrc={mainImage} />

      {/* Tech + why no UV */}
      <section className="border-y border-ink/8 bg-white/40">
        <div className="section-pad grid gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-4xl">{t("techTitle")}</h2>
            <p className="mt-3 text-sm text-ink-mute sm:mt-4 sm:text-base">{t("techBody")}</p>
            <LoopVideo
              src="/videos/gifpod.mp4?v=lite"
              poster="/images/ultrasonic-tech.webp"
              className="relative mt-6 aspect-[4/3] rounded-[1.25rem] shadow-soft sm:mt-8 sm:rounded-[1.4rem]"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-4xl">{t("whyNoUvTitle")}</h2>
            <p className="mt-3 text-sm text-ink-mute sm:mt-4 sm:text-base">{t("whyNoUvBody")}</p>
            <VideoSlot
              slot={5}
              className="mt-6 sm:mt-8"
              label={locale === "ar" ? "فيديو التقنية" : "Technology video"}
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section-pad">
        <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-5xl">{t("howTitle")}</h2>
        <p className="mt-3 max-w-xl text-sm text-ink-mute sm:text-base">{t("howSub")}</p>
        <VideoSlot
          slot={6}
          className="mt-6 sm:mt-8"
          label={locale === "ar" ? "فيديو الشرح الكامل" : "Full explain video"}
        />
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {[
            [t("stepWave"), t("stepWaveBody")],
            [t("stepCavitation"), t("stepCavitationBody")],
            [t("stepMicro"), t("stepMicroBody")],
          ].map(([title, body], i) => (
            <div key={title} className="rounded-[1.25rem] bg-white/80 p-5 shadow-soft">
              <p className="font-display text-3xl text-aqua/40">0{i + 1}</p>
              <h3 className="mt-2 font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink-mute">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 steps */}
      <section className="border-y border-ink/8 bg-ink text-pearl">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-28">
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl">{t("stepsTitle")}</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-8">
            {[
              [t("step1"), t("step1Body"), "/images/step-01-fill.webp"],
              [t("step2"), t("step2Body"), "/images/step-02-place.webp"],
              [t("step3"), t("step3Body"), "/images/pod-white.webp"],
              [t("step4"), t("step4Body"), "/images/appliance.webp"],
            ].map(([title, body, img], i) => (
              <div key={title}>
                <div className="relative mb-3 aspect-square overflow-hidden rounded-[1.1rem]">
                  <Image src={img} alt="" fill className="object-cover" sizes="40vw" />
                </div>
                <p className="text-xs text-aqua-bright sm:text-sm">0{i + 1}</p>
                <h3 className="mt-1 text-sm font-semibold sm:text-lg">{title}</h3>
                <p className="mt-1 text-xs text-pearl/70 sm:text-sm">{body}</p>
              </div>
            ))}
          </div>
          <VideoSlot
            slot={7}
            className="mt-10 border-pearl/20 bg-white/5 md:mt-12"
            label={locale === "ar" ? "فيديو الخطوات" : "Steps video"}
          />
        </div>
      </section>

      {/* Kit + specs */}
      <section id="details" className="border-y border-ink/8 bg-white/40">
        <div className="section-pad grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-4xl">{t("kitTitle")}</h2>
            <ul className="mt-6 space-y-3 text-sm text-ink-soft sm:mt-8 sm:text-base">
              {(locale === "ar"
                ? [
                    "١× جهاز بودسمايل فوق صوتي",
                    "٣٠× قرص تنظيف (بداية)",
                    "كابل USB",
                    "دليل سريع",
                  ]
                : [
                    "1× Podsmile ultrasonic cleaner pod",
                    "30× cleaning tablets (starter)",
                    "USB power cable",
                    "Quick-start guide",
                  ]
              ).map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
                  {item}
                </li>
              ))}
            </ul>
            <KitTablets className="mt-6 sm:mt-8" />
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-4xl">{t("specsTitle")}</h2>
            <dl className="mt-6 space-y-3 text-sm sm:mt-8 sm:space-y-4">
              {[
                ["Frequency", "42,000 Hz", "التردد", "42,000 هرتز"],
                ["Tank", "Stainless · ~150ml", "الخزان", "ستانلس · ~150مل"],
                ["Size", "115 × 115 × 83mm", "الحجم", "115 × 115 × 83مم"],
                ["Weight", "~310g", "الوزن", "~310غ"],
                ["Power", "USB / wall", "الطاقة", "USB / جدار"],
                ["Cycle", "~5 minutes", "الدورة", "~5 دقائق"],
              ].map((row) => (
                <div key={row[0]} className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-ink-mute">{locale === "ar" ? row[2] : row[0]}</dt>
                  <dd className="font-medium text-ink">{locale === "ar" ? row[3] : row[1]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Dentists */}
      <section className="section-pad">
        <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-4xl">{t("dentistsTitle")}</h2>
        <p className="mt-3 text-sm text-ink-mute sm:text-base">{t("dentistsSub")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-5 sm:mt-10 sm:gap-8">
          {DOCTORS.map((doc) => {
            const name = locale === "ar" ? doc.nameAr : doc.nameEn;
            const title = locale === "ar" ? doc.titleAr : doc.titleEn;
            return (
              <div key={doc.src} className="flex w-24 flex-col items-center gap-2 sm:w-32">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border border-ink/10 bg-[#F2FBF8] shadow-soft sm:h-28 sm:w-28">
                  <Image
                    src={doc.src}
                    alt={name}
                    fill
                    className="object-cover"
                    sizes="(max-width:640px) 80px, 112px"
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium leading-snug text-ink sm:text-sm">{name}</p>
                  <p className="mt-0.5 text-[10px] text-ink-mute sm:text-xs">{title}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-y border-ink/8 bg-white/40">
        <div className="section-pad">
          <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-5xl">{t("reviewsTitle")}</h2>
          <div className="mt-6 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
            {REVIEWS.map((r) => (
              <blockquote key={r.nameEn} className="rounded-[1.25rem] bg-pearl p-5 shadow-soft sm:rounded-[1.4rem] sm:p-6">
                <p className="text-sm text-ink-soft sm:text-base">
                  “{locale === "ar" ? r.textAr : r.textEn}”
                </p>
                <footer className="mt-4 text-sm font-medium text-ink">
                  {locale === "ar" ? r.nameAr : r.nameEn}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-pad">
        <h2 className="font-display text-2xl text-ink sm:text-3xl md:text-5xl">{t("faqTitle")}</h2>
        <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10 md:mt-10">
          {FAQS.map((f) => (
            <details key={f.qEn} className="group py-4 md:py-5">
              <summary className="cursor-pointer list-none text-sm font-medium text-ink sm:text-base">
                <span className="flex items-center justify-between gap-3">
                  {locale === "ar" ? f.qAr : f.qEn}
                  <span className="shrink-0 text-aqua transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm text-ink-mute">
                {locale === "ar" ? f.aAr : f.aEn}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-28 md:px-8 md:pb-24">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-aqua-bright via-aqua-deep to-ink px-5 py-10 text-pearl shadow-lift sm:rounded-[2rem] sm:px-8 sm:py-12 md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aqua-bright/30 blur-3xl" />
          <p className="relative font-display text-2xl sm:text-3xl md:text-5xl">{t("ctaTitle")}</p>
          <p className="relative mt-3 max-w-lg text-sm text-pearl/80 sm:mt-4 sm:text-base">{t("ctaBody")}</p>
          <div className="relative mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={add}
              className="rounded-full bg-pearl px-7 py-3.5 text-sm font-semibold text-ink"
            >
              {t("addToCart")} — {formatAed(PRICE)}
            </button>
            <button
              type="button"
              onClick={buyNow}
              className="rounded-full border border-pearl/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-pearl backdrop-blur"
            >
              {t("buyCod")}
            </button>
          </div>
        </div>
      </section>

      <StickyCodBar price={PRICE} compareAt={COMPARE} />
    </main>
  );
}
