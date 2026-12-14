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
import { ProductStage } from "@/components/product-stage";
import { SiteHeader } from "@/components/site-header";
import { StickyCodBar } from "@/components/sticky-cod-bar";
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

      {/* BUY BOX */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-6 md:grid-cols-[1.2fr_1fr] md:gap-12 md:px-8 md:py-12">
        <div className="relative self-start md:sticky md:top-24">
          <ProductStage
            src={active === 0 ? mainImage : GALLERY[active]}
            className="max-w-none"
            sizes="(max-width: 768px) 90vw, 50vw"
            priority
          />
          <div className="mt-4 flex gap-2.5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {GALLERY.map((src, i) => {
              const isProduct = /pod-white|pod-blue|tablets|appliance/i.test(src);
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 bg-gradient-to-b from-white to-[#e8f7f3] transition-all sm:h-20 sm:w-20 ${
                    active === i
                      ? "border-aqua shadow-soft ring-2 ring-aqua/25"
                      : "border-ink/8 opacity-80"
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    className={
                      isProduct
                        ? "object-contain object-center p-1.5"
                        : "object-cover object-center"
                    }
                    sizes="80px"
                  />
                </button>
              );
            })}
          </div>
          <VideoSlot
            className="mt-5"
            label={locale === "ar" ? "فيديو المنتج" : "Product video"}
          />
        </div>

        <div className="flex flex-col">
          <div className="mb-3 flex items-center gap-2 text-gold">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <IconStar key={i} className="h-4 w-4" />
              ))}
            </div>
            <span className="text-sm font-medium text-ink-soft">{t("reviewsCount")}</span>
          </div>

          <h1 className="font-display text-4xl leading-tight text-ink md:text-5xl">
            {t("brand")}™ Ultrasonic Cleaner
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-mute">{t("heroTitle")}</p>

          <div className="mt-6 flex items-end gap-3">
            <span className="text-4xl font-bold text-ink">{formatAed(PRICE)}</span>
            <span className="mb-1 text-xl text-ink-mute line-through">{formatAed(COMPARE)}</span>
            <span className="mb-2 ml-2 rounded-md bg-aqua/10 px-2 py-1 text-xs font-bold uppercase tracking-wider text-aqua">
              Sale
            </span>
          </div>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">{t("colorsTitle")}</span>
              <span className="text-sm text-ink-mute">{colorLabel}</span>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setColor("white");
                  setActive(0);
                }}
                className={`h-14 w-14 rounded-full border-2 p-1 transition-all ${
                  color === "white" ? "border-aqua" : "border-transparent"
                }`}
              >
                <div className="h-full w-full rounded-full border border-black/5 bg-[#f4f4f4] shadow-inner" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setColor("blue");
                  setActive(0);
                }}
                className={`h-14 w-14 rounded-full border-2 p-1 transition-all ${
                  color === "blue" ? "border-aqua" : "border-transparent"
                }`}
              >
                <div className="h-full w-full rounded-full border border-black/5 bg-[#d0e3eb] shadow-inner" />
              </button>
            </div>
          </div>

          <div className="mt-8">
            <span className="mb-3 block text-sm font-semibold text-ink">{t("qty")}</span>
            <div className="flex h-12 w-32 items-center rounded-full border border-ink/20">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="flex-1 text-xl font-light transition-colors hover:text-aqua"
              >
                -
              </button>
              <span className="w-10 text-center font-semibold">{qty}</span>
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
            className={`mt-8 rounded-2xl border-2 p-4 transition-all ${
              upsellAdded ? "border-aqua bg-aqua/5" : "border-ink/10 bg-white"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
                <Image src="/images/tablets.webp" alt="Tablets" fill className="object-cover" sizes="64px" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-ink md:text-base">{t("upsellTitle")}</h4>
                <p className="mt-1 text-xs text-ink-mute">{t("upsellDesc")}</p>
                <p className="mt-1 text-sm font-bold text-aqua">{t("upsellPrice")}</p>
              </div>
              <button
                type="button"
                onClick={() => setUpsellAdded(!upsellAdded)}
                className={`flex h-10 w-24 items-center justify-center rounded-full text-sm font-bold transition-all ${
                  upsellAdded ? "bg-aqua text-white" : "bg-ink/5 text-ink hover:bg-ink/10"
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

      {/* Trust strip */}
      <section className="border-y border-ink/8 bg-white/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 md:grid-cols-4 md:px-8">
          {[
            [IconWave, t("trust1")],
            [IconTruck, t("trust2")],
            [IconShield, t("trust3")],
            [IconSpark, t("trust4")],
          ].map(([Icon, label], i) => {
            const I = Icon as typeof IconWave;
            return (
              <div key={i} className="flex items-center gap-3 text-sm font-medium text-ink-soft">
                <I className="text-aqua" />
                <span>{label as string}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Problem / solution */}
      <section className="section-pad">
        <h2 className="font-display text-3xl text-ink md:text-5xl">{t("problemTitle")}</h2>
        <p className="mt-4 max-w-2xl text-ink-mute">{t("problemBody")}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            [t("problem"), t("problemText")],
            [t("solution"), t("solutionText")],
            [t("result"), t("resultText")],
          ].map(([title, body]) => (
            <div key={title} className="border-t border-aqua/40 pt-5">
              <h3 className="font-display text-xl text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink-mute">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What it cleans */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-2 md:px-8 md:py-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] shadow-lift">
            <Image src="/images/lifestyle.webp" alt="" fill className="object-cover" sizes="50vw" />
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("cleansTitle")}</h2>
            <p className="mt-3 text-ink-mute">{t("cleansBody")}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {cleans.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-gold/70 pl-4 text-ink-soft rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-4"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative mt-8 h-40 w-40 overflow-hidden rounded-2xl shadow-soft">
              <Image src="/images/appliance.webp" alt="" fill className="object-cover" sizes="160px" />
            </div>
          </div>
        </div>
      </section>

      {/* Tech + why no UV */}
      <section className="border-y border-ink/8 bg-white/40">
        <div className="section-pad grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("techTitle")}</h2>
            <p className="mt-4 text-ink-mute">{t("techBody")}</p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.4rem] shadow-soft">
              <Image src="/images/pod-tank.webp" alt="" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("whyNoUvTitle")}</h2>
            <p className="mt-4 text-ink-mute">{t("whyNoUvBody")}</p>
            <VideoSlot
              className="mt-8"
              label={locale === "ar" ? "فيديو التقنية" : "Technology video"}
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section-pad">
        <h2 className="font-display text-3xl text-ink md:text-5xl">{t("howTitle")}</h2>
        <p className="mt-3 max-w-xl text-ink-mute">{t("howSub")}</p>
        <VideoSlot
          className="mt-8"
          label={locale === "ar" ? "فيديو الشرح الكامل" : "Full explain video"}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            [t("stepWave"), t("stepWaveBody")],
            [t("stepCavitation"), t("stepCavitationBody")],
            [t("stepMicro"), t("stepMicroBody")],
          ].map(([title, body], i) => (
            <div key={title} className="rounded-[1.25rem] bg-white/70 p-6 shadow-soft">
              <p className="font-display text-3xl text-aqua/40">0{i + 1}</p>
              <h3 className="mt-2 font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink-mute">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 steps */}
      <section className="border-y border-ink/8 bg-ink text-pearl">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <h2 className="font-display text-3xl md:text-5xl">{t("stepsTitle")}</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [t("step1"), t("step1Body"), "/images/pod-tank.webp"],
              [t("step2"), t("step2Body"), "/images/step-drop.webp"],
              [t("step3"), t("step3Body"), "/images/pod-white.webp"],
              [t("step4"), t("step4Body"), "/images/appliance.webp"],
            ].map(([title, body, img], i) => (
              <div key={title}>
                <div className="relative mb-4 aspect-square overflow-hidden rounded-[1.2rem]">
                  <Image src={img} alt="" fill className="object-cover" sizes="25vw" />
                </div>
                <p className="text-sm text-aqua-bright">0{i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-pearl/70">{body}</p>
              </div>
            ))}
          </div>
          <VideoSlot
            className="mt-12 border-pearl/20 bg-white/5"
            label={locale === "ar" ? "فيديو الخطوات" : "Steps video"}
          />
        </div>
      </section>

      {/* Colors */}
      <section className="section-pad">
        <h2 className="font-display text-3xl text-ink md:text-4xl">{t("colorsTitle")}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { name: t("colorWhite"), img: "/images/pod-white.webp", sku: "ULTRA-POD-KIT-WHITE" },
            { name: t("colorBlue"), img: "/images/pod-blue.webp", sku: "ULTRA-POD-KIT-BLUE" },
          ].map((c) => (
            <button
              key={c.sku}
              type="button"
              onClick={() =>
                addItem({
                  sku: c.sku,
                  name: `Podsmile Pod · ${c.name}`,
                  price: PRICE,
                  image: c.img,
                  color: c.name,
                })
              }
              className="group overflow-hidden rounded-[1.6rem] bg-white/70 text-start shadow-soft transition hover:shadow-lift"
            >
              <div className="relative aspect-square">
                <Image
                  src={c.img}
                  alt={c.name}
                  fill
                  className="object-cover transition group-hover:scale-[1.02]"
                  sizes="50vw"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <span className="font-medium text-ink">{c.name}</span>
                <span className="text-sm text-aqua-deep">{t("addToCart")}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Kit + specs */}
      <section id="details" className="border-y border-ink/8 bg-white/40">
        <div className="section-pad grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("kitTitle")}</h2>
            <ul className="mt-8 space-y-3 text-ink-soft">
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
            <div className="relative mt-8 aspect-square max-w-sm overflow-hidden rounded-[1.4rem] shadow-soft">
              <Image src="/images/tablets.webp" alt="" fill className="object-cover" sizes="400px" />
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("specsTitle")}</h2>
            <dl className="mt-8 space-y-4 text-sm">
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
        <h2 className="font-display text-3xl text-ink md:text-4xl">{t("dentistsTitle")}</h2>
        <p className="mt-3 text-ink-mute">{t("dentistsSub")}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-dashed border-ink/20 bg-white/50 text-center text-[10px] uppercase tracking-wider text-ink-mute"
            >
              {locale === "ar" ? "صورة طبيب" : "Clinician photo"}
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-y border-ink/8 bg-white/40">
        <div className="section-pad">
          <h2 className="font-display text-3xl text-ink md:text-5xl">{t("reviewsTitle")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <blockquote key={r.nameEn} className="rounded-[1.4rem] bg-pearl p-6 shadow-soft">
                <p className="text-ink-soft">“{locale === "ar" ? r.textAr : r.textEn}”</p>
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
        <h2 className="font-display text-3xl text-ink md:text-5xl">{t("faqTitle")}</h2>
        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {FAQS.map((f) => (
            <details key={f.qEn} className="group py-5">
              <summary className="cursor-pointer list-none font-medium text-ink">
                <span className="flex items-center justify-between gap-4">
                  {locale === "ar" ? f.qAr : f.qEn}
                  <span className="text-aqua transition group-open:rotate-45">+</span>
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
      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-aqua-bright via-aqua-deep to-ink px-8 py-12 text-pearl shadow-lift md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aqua-bright/30 blur-3xl" />
          <p className="relative font-display text-3xl md:text-5xl">{t("ctaTitle")}</p>
          <p className="relative mt-4 max-w-lg text-pearl/80">{t("ctaBody")}</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={add}
              className="rounded-full bg-pearl px-7 py-3.5 text-sm font-semibold text-ink transition hover:scale-[1.03]"
            >
              {t("addToCart")} — {formatAed(PRICE)}
            </button>
            <button
              type="button"
              onClick={buyNow}
              className="rounded-full border border-pearl/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-pearl backdrop-blur transition hover:bg-white/20"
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
