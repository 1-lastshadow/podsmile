"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IconShield,
  IconSpark,
  IconTruck,
  IconWave,
} from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { StickyCodBar } from "@/components/sticky-cod-bar";
import { VideoSlot } from "@/components/video-slot";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

const PRICE = 249;
const COMPARE = 349;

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

export function HomePage() {
  const { t, locale } = useI18n();
  const { addItem, openCheckout } = useCart();
  const cleans = locale === "ar" ? CLEANS_AR : CLEANS_EN;

  function addKit() {
    addItem({
      sku: "ULTRA-POD-KIT",
      name: "Podsmile Ultrasonic Pod Kit",
      price: PRICE,
      image: "/images/pod-white.webp",
      color: locale === "ar" ? t("colorWhite") : "Arctic White",
    });
  }

  function buyKitCod() {
    addKit();
    openCheckout();
  }

  return (
    <main className="pb-24 md:pb-0">
      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/pod-hero.webp"
            alt=""
            fill
            priority
            className="object-cover object-[center_30%] scale-105 opacity-95"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f4faf8] via-[#f4faf8]/92 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#eef4f1] via-transparent to-[#f4faf8]/60" />
        </div>
        <SiteHeader />
        <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pb-20 pt-28 md:grid-cols-2 md:px-8 md:pb-24">
          <div className="max-w-xl reveal">
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/brand/mark.webp"
                alt="Podsmile"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover shadow-soft ring-2 ring-aqua/20"
              />
              <p className="font-display text-4xl font-semibold text-ink sm:text-5xl md:text-6xl">
                {t("brand")}
              </p>
            </div>
            <h1 className="mt-2 text-lg text-ink-soft sm:text-xl reveal reveal-delay-1">
              {t("heroTitle")}
            </h1>
            <p className="mt-3 text-sm text-ink-mute reveal reveal-delay-2">{t("heroSub")}</p>
            <p className="mt-5 flex flex-wrap items-baseline gap-3 reveal reveal-delay-2">
              <span className="text-3xl font-bold text-aqua-deep">{formatAed(PRICE)}</span>
              <span className="text-sm text-ink-mute line-through">{formatAed(COMPARE)}</span>
              <span className="rounded-full bg-aqua/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-aqua">
                COD
              </span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3 reveal reveal-delay-3">
              <button
                type="button"
                onClick={addKit}
                className="rounded-full bg-aqua px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-aqua/30 transition hover:scale-[1.03] hover:bg-aqua-deep active:scale-[0.98]"
              >
                {t("addToCart")}
              </button>
              <Link
                href="/product"
                className="rounded-full border border-ink/15 bg-white/70 px-5 py-3.5 text-sm font-medium text-ink-soft backdrop-blur transition hover:border-aqua/40 hover:bg-white"
              >
                {t("navProduct")}
              </Link>
            </div>
          </div>

          {/* 3D product stage */}
          <div className="product-stage relative mx-auto hidden w-full max-w-md md:block reveal reveal-delay-2">
            <div className="product-glow absolute inset-8 rounded-full" />
            <div className="pulse-ring relative mx-auto aspect-square w-[85%]">
              <div className="product-stage-card animate-float-3d relative h-full w-full overflow-hidden rounded-[2rem] bg-white/40">
                <Image
                  src="/images/pod-white.webp"
                  alt="Podsmile pod"
                  fill
                  className="object-cover"
                  sizes="420px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-y border-ink/8 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 md:grid-cols-4 md:px-8">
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
                className="flex items-center gap-3 rounded-2xl bg-aqua/5 px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-aqua/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-aqua shadow-soft">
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

      {/* What it cleans + lifestyle */}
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
                <li key={item} className="border-l-2 border-gold/70 pl-4 text-ink-soft rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-4">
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
            <VideoSlot className="mt-8" label={locale === "ar" ? "فيديو التقنية" : "Technology video"} />
          </div>
        </div>
      </section>

      {/* How it works science */}
      <section id="how" className="section-pad">
        <h2 className="font-display text-3xl text-ink md:text-5xl">{t("howTitle")}</h2>
        <p className="mt-3 max-w-xl text-ink-mute">{t("howSub")}</p>
        <VideoSlot className="mt-8" label={locale === "ar" ? "فيديو الشرح الكامل" : "Full explain video"} />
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

      {/* 4 steps ritual */}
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
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {[
            { name: t("colorWhite"), img: "/images/pod-white.webp", sku: "ULTRA-POD-KIT-WHITE" },
            { name: t("colorBlue"), img: "/images/pod-blue.webp", sku: "ULTRA-POD-KIT-BLUE" },
          ].map((c, i) => (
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
              className="product-stage group text-start"
            >
              <div className="product-glow absolute inset-4 rounded-full opacity-70" />
              <div
                className={`product-stage-card relative overflow-hidden rounded-[1.6rem] bg-white/80 shadow-soft transition hover:shadow-lift ${
                  i === 1 ? "[transform:rotateY(8deg)_rotateX(4deg)]" : ""
                }`}
              >
                <div className="relative aspect-square">
                  <Image
                    src={c.img}
                    alt={c.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    sizes="50vw"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="font-medium text-ink">{c.name}</span>
                  <span className="rounded-full bg-aqua/10 px-3 py-1 text-sm font-semibold text-aqua-deep">
                    {t("addToCart")}
                  </span>
                </div>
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

      {/* Dentist endorsement slots — empty photo circles (no competitor faces) */}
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
                <p className="text-ink-soft">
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
          <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
          <p className="relative font-display text-3xl md:text-5xl">{t("ctaTitle")}</p>
          <p className="relative mt-4 max-w-lg text-pearl/80">{t("ctaBody")}</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={addKit}
              className="rounded-full bg-pearl px-7 py-3.5 text-sm font-semibold text-ink shadow-soft transition hover:scale-[1.03]"
            >
              {t("addToCart")} — {formatAed(PRICE)}
            </button>
            <button
              type="button"
              onClick={buyKitCod}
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
