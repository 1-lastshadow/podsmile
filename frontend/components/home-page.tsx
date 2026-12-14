"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import {
  IconShield,
  IconSpark,
  IconTruck,
  IconWave,
} from "@/components/icons";
import { ProductStage } from "@/components/product-stage";
import { Reveal } from "@/components/reveal";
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

  // ── 3D tilt (desktop mouse-move only; touch devices never fire mousemove) ──
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;   // -10 → +10 deg
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;  // -10 → +10 deg
    setTilt({ x: y, y: x });
  };
  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <main className="overflow-x-hidden pb-32 md:pb-0">
      {/* ─── HERO — bulletproof mobile-first ─── */}
      <section className="relative flex min-h-[90svh] flex-col overflow-hidden">
        {/* Background gradient — no hero image to fight with */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f4faf8] to-[#eef4f1]" />

        <SiteHeader />

        {/* Content: single column centered on mobile → two columns on md+ */}
        <div className="flex flex-1 items-center justify-center overflow-x-hidden px-4 py-8 md:py-12">
          <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col items-center gap-10 md:flex-row md:items-center md:gap-16">

            {/* ── Text block ── order-2 on mobile (product shows first) */}
            <div className="order-2 w-full min-w-0 md:order-1 md:flex-1">
              <div className="mb-3 flex w-full justify-center md:justify-start">
                <BrandLogo size="lg" href={undefined} />
              </div>
              <h1 className="mt-2 w-full break-words text-balance text-center text-base leading-snug text-ink-soft reveal reveal-delay-1 sm:text-xl md:text-left">
                {t("heroTitle")}
              </h1>
              <p className="mt-2 w-full break-words text-center text-sm text-ink-mute reveal reveal-delay-2 md:text-left">
                {t("heroSub")}
              </p>
              <p className="mt-5 flex w-full flex-wrap items-baseline justify-center gap-2.5 reveal reveal-delay-2 md:justify-start">
                <span className="text-3xl font-bold text-aqua-deep">{formatAed(PRICE)}</span>
                <span className="text-sm text-ink-mute line-through">{formatAed(COMPARE)}</span>
                <span className="rounded-full bg-aqua/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-aqua-deep">
                  COD
                </span>
              </p>
              {/* CTA buttons */}
              <div className="mt-8 flex w-full flex-col items-center gap-3 reveal reveal-delay-3 md:flex-row md:items-start md:justify-start">
                <button
                  type="button"
                  onClick={buyKitCod}
                  className="w-full max-w-[260px] rounded-full bg-gradient-to-r from-aqua-bright to-aqua-deep px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-aqua/35 transition active:scale-[0.98] md:w-auto md:max-w-none"
                >
                  {t("buyCod")}
                </button>
                <Link
                  href="/product"
                  className="w-full max-w-[260px] rounded-full border border-ink/15 bg-white/80 px-5 py-3.5 text-center text-sm font-medium text-ink-soft backdrop-blur transition md:w-auto md:max-w-none"
                >
                  {t("navProduct")}
                </Link>
              </div>
            </div>

            {/* ── Product stage ── order-1 on mobile (shown first), right col on md+ */}
            <div className="order-1 flex w-full min-w-0 justify-center md:order-2 md:flex-1">
              <div
                ref={stageRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="hero-stage-tilt relative w-full min-w-0 max-w-[300px] md:max-w-none"
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: "transform 0.3s ease",
                }}
              >
                {/* Ambient glow ring behind product */}
                <div
                  className="absolute inset-0 -z-10 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(94,234,212,0.4) 0%, rgba(94,234,212,0.2) 40%, transparent 70%)",
                  }}
                />
                <ProductStage
                  src="/images/pod-white.webp"
                  priority
                  className="drop-shadow-[0_40px_60px_rgba(13,143,127,0.35)]"
                />
                {/* Floating badge — inset so it cannot peek past viewport */}
                <div className="absolute bottom-4 end-4 z-10 animate-bounce rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-aqua-deep shadow-lg backdrop-blur-sm">
                  ✦ COD • Free Shipping
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust — horizontal scroll on phone */}
      <section className="border-y border-ink/8 bg-white/80 backdrop-blur-sm">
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
        <Reveal>
          <h2 className="font-display text-3xl text-ink md:text-5xl">{t("problemTitle")}</h2>
          <p className="mt-4 max-w-2xl text-ink-mute">{t("problemBody")}</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
          {[
            [t("problem"), t("problemText")],
            [t("solution"), t("solutionText")],
            [t("result"), t("resultText")],
          ].map(([title, body], i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="rounded-2xl border border-aqua/20 bg-white/60 p-5 pt-4 shadow-soft">
                <h3 className="font-display text-xl text-ink">{title}</h3>
                <p className="mt-2 text-sm text-ink-mute">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What it cleans — mobile-first stack */}
      <section className="overflow-hidden px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-10">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] shadow-soft">
              <div className="product-glow absolute inset-6 opacity-60" />
              <div className="relative h-full w-full overflow-hidden rounded-[1.4rem]">
                <Image
                  src="/images/lifestyle.webp"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("cleansTitle")}</h2>
            <p className="mt-3 text-ink-mute">{t("cleansBody")}</p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {cleans.map((item) => (
                <li
                  key={item}
                  className="rounded-xl bg-white/70 px-4 py-3 text-sm text-ink-soft shadow-soft border-s-2 border-gold"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative mt-6 h-36 w-36 overflow-hidden rounded-2xl shadow-lift md:h-40 md:w-40">
              <Image src="/images/appliance.webp" alt="" fill className="object-cover" sizes="160px" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tech + why no UV */}
      <section className="border-y border-ink/8 bg-white/40">
        <div className="section-pad grid gap-10 md:grid-cols-2 md:gap-12">
          <Reveal>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("techTitle")}</h2>
            <p className="mt-4 text-ink-mute">{t("techBody")}</p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.4rem] shadow-soft">
              <div className="relative h-full w-full overflow-hidden rounded-[1.4rem]">
                <Image src="/images/pod-tank.webp" alt="" fill className="object-cover" sizes="50vw" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("whyNoUvTitle")}</h2>
            <p className="mt-4 text-ink-mute">{t("whyNoUvBody")}</p>
            <VideoSlot
              slot={1}
              className="mt-8"
              label={locale === "ar" ? "١ · فيديو التقنية" : "1 · Technology video"}
            />
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section-pad">
        <Reveal>
          <h2 className="font-display text-3xl text-ink md:text-5xl">{t("howTitle")}</h2>
          <p className="mt-3 max-w-xl text-ink-mute">{t("howSub")}</p>
        </Reveal>
        <Reveal delay={80}>
          <VideoSlot
            slot={2}
            className="mt-8"
            label={locale === "ar" ? "٢ · فيديو الشرح الكامل" : "2 · Full explain video"}
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {[
            [t("stepWave"), t("stepWaveBody")],
            [t("stepCavitation"), t("stepCavitationBody")],
            [t("stepMicro"), t("stepMicroBody")],
          ].map(([title, body], i) => (
            <Reveal key={title} delay={i * 90}>
              <div className="rounded-[1.25rem] bg-white/80 p-5 shadow-soft md:p-6">
                <p className="font-display text-3xl text-aqua/40">0{i + 1}</p>
                <h3 className="mt-2 font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-ink-mute">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4 steps */}
      <section className="border-y border-ink/8 bg-ink text-pearl">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-28">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl">{t("stepsTitle")}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-8">
            {[
              [t("step1"), t("step1Body"), "/images/pod-tank.webp"],
              [t("step2"), t("step2Body"), "/images/step-drop.webp"],
              [t("step3"), t("step3Body"), "/images/pod-white.webp"],
              [t("step4"), t("step4Body"), "/images/appliance.webp"],
            ].map(([title, body, img], i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="relative mb-3 aspect-square overflow-hidden rounded-[1.1rem]">
                  <Image src={img} alt="" fill className="object-cover" sizes="40vw" />
                </div>
                <p className="text-xs text-aqua-bright sm:text-sm">0{i + 1}</p>
                <h3 className="mt-1 text-sm font-semibold sm:text-lg">{title}</h3>
                <p className="mt-1 text-xs text-pearl/70 sm:text-sm">{body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={100}>
            <VideoSlot
              slot={3}
              className="mt-10 border-pearl/20 bg-white/5 md:mt-12"
              label={locale === "ar" ? "٣ · فيديو الخطوات" : "3 · Steps video"}
            />
          </Reveal>
        </div>
      </section>

      {/* Colors */}
      <section className="section-pad">
        <Reveal>
          <h2 className="font-display text-3xl text-ink md:text-4xl">{t("colorsTitle")}</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:mt-10 md:gap-8">
          {[
            { name: t("colorWhite"), img: "/images/pod-white.webp", sku: "ULTRA-POD-KIT-WHITE" },
            { name: t("colorBlue"), img: "/images/pod-blue.webp", sku: "ULTRA-POD-KIT-BLUE" },
          ].map((c, i) => (
            <Reveal key={c.sku} delay={i * 100}>
              <button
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
                className="group relative w-full text-start"
              >
                <div className="product-glow absolute inset-3 rounded-full opacity-70" />
                <div className="relative overflow-hidden rounded-[1.4rem] bg-white/85 shadow-soft">
                  <div className="relative aspect-square">
                    <Image
                      src={c.img}
                      alt={c.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width:640px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex items-center justify-between px-4 py-3.5 sm:px-5 sm:py-4">
                    <span className="font-medium text-ink">{c.name}</span>
                    <span className="rounded-full bg-aqua/10 px-3 py-1 text-xs font-semibold text-aqua-deep sm:text-sm">
                      {t("addToCart")}
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Kit + specs */}
      <section id="details" className="border-y border-ink/8 bg-white/40">
        <div className="section-pad grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("kitTitle")}</h2>
            <ul className="mt-6 space-y-3 text-ink-soft md:mt-8">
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
            <div className="relative mt-8 aspect-square max-w-xs overflow-hidden rounded-[1.4rem] shadow-soft">
              <Image src="/images/tablets.webp" alt="" fill className="object-cover" sizes="320px" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-3xl text-ink md:text-4xl">{t("specsTitle")}</h2>
            <dl className="mt-6 space-y-4 text-sm md:mt-8">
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
          </Reveal>
        </div>
      </section>

      {/* Dentists */}
      <section className="section-pad">
        <Reveal>
          <h2 className="font-display text-3xl text-ink md:text-4xl">{t("dentistsTitle")}</h2>
          <p className="mt-3 text-ink-mute">{t("dentistsSub")}</p>
        </Reveal>
        <div className="mt-8 flex flex-wrap justify-center gap-4 md:mt-10 md:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-dashed border-ink/20 bg-white/50 text-center text-[10px] uppercase tracking-wider text-ink-mute md:h-28 md:w-28"
            >
              {locale === "ar" ? "صورة طبيب" : "Clinician photo"}
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-y border-ink/8 bg-white/40">
        <div className="section-pad">
          <Reveal>
            <h2 className="font-display text-3xl text-ink md:text-5xl">{t("reviewsTitle")}</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.nameEn} delay={i * 80}>
                <blockquote className="rounded-[1.4rem] bg-pearl p-5 shadow-soft md:p-6">
                  <p className="text-ink-soft">
                    “{locale === "ar" ? r.textAr : r.textEn}”
                  </p>
                  <footer className="mt-4 text-sm font-medium text-ink">
                    {locale === "ar" ? r.nameAr : r.nameEn}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-pad">
        <Reveal>
          <h2 className="font-display text-3xl text-ink md:text-5xl">{t("faqTitle")}</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10 md:mt-10">
          {FAQS.map((f) => (
            <details key={f.qEn} className="group py-4 md:py-5">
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
      <section className="mx-auto max-w-6xl px-4 pb-28 md:px-8 md:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-aqua-bright via-aqua-deep to-ink px-6 py-10 text-pearl shadow-lift md:rounded-[2rem] md:px-14 md:py-16">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aqua-bright/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
            <p className="relative font-display text-3xl md:text-5xl">{t("ctaTitle")}</p>
            <p className="relative mt-4 max-w-lg text-pearl/80">{t("ctaBody")}</p>
            <div className="relative mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={addKit}
                className="rounded-full bg-pearl px-7 py-3.5 text-sm font-semibold text-ink shadow-soft transition active:scale-[0.98]"
              >
                {t("addToCart")} — {formatAed(PRICE)}
              </button>
              <button
                type="button"
                onClick={buyKitCod}
                className="rounded-full border border-pearl/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-pearl backdrop-blur transition"
              >
                {t("buyCod")}
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      <StickyCodBar price={PRICE} compareAt={COMPARE} />
    </main>
  );
}
