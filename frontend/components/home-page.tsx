"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { IconShield, IconSpark, IconTruck } from "@/components/icons";
import { ProductStage } from "@/components/product-stage";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { StickyCodBar } from "@/components/sticky-cod-bar";
import { VideoSlot } from "@/components/video-slot";
import { useCart } from "@/lib/cart";
import { DOCTORS } from "@/lib/doctors";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

const PRICE = 249;
const COMPARE = 349;

export function HomePage() {
  const { t, locale } = useI18n();
  const { addItem, openCheckout } = useCart();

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

  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setTilt({ x: y, y: x });
  };
  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const benefits =
    locale === "ar"
      ? [
          {
            title: "تنظيف أعمق من النقع",
            body: "موجات فوق صوتية تصل إلى الشقوق التي تفوتها الفرشاة والأقراص وحدها.",
            img: "/images/gallery-problem-solution-1.jpg",
          },
          {
            title: "روتين ليلي بسيط",
            body: "املأ · ضع الجهاز · اضغط تشغيل. بضع دقائق لنتيجة أوضح وألطف.",
            img: "/images/gallery-lifestyle-open.jpg",
          },
          {
            title: "مصمم للتقويم والواقيات",
            body: "تقويم شفاف، ريتينر، واقي ليل — بدون خدش البلاستيك الشفاف.",
            img: "/images/gallery-lifestyle-duo.jpg",
          },
        ]
      : [
          {
            title: "Deeper than soaking",
            body: "Ultrasonic waves reach grooves brushing and tablets alone miss.",
            img: "/images/gallery-problem-solution-1.jpg",
          },
          {
            title: "A simple nightly ritual",
            body: "Fill · place · start. A few minutes for clearer, fresher appliances.",
            img: "/images/gallery-lifestyle-open.jpg",
          },
          {
            title: "Built for aligners & guards",
            body: "Clear trays, retainers, night guards — without scratching clear plastic.",
            img: "/images/gallery-lifestyle-duo.jpg",
          },
        ];

  const trustItems =
    locale === "ar"
      ? [
          [IconTruck, "توصيل مجاني داخل الإمارات"],
          [IconShield, "الدفع عند الاستلام"],
          [IconSpark, "تقنية 42,000 هرتز"],
        ]
      : [
          [IconTruck, "Free UAE delivery"],
          [IconShield, "Cash on delivery"],
          [IconSpark, "42,000 Hz ultrasonic"],
        ];

  return (
    <main className="overflow-x-hidden pb-32 md:pb-0">
      {/* ─── HERO ─── */}
      <section className="relative flex min-h-[90svh] flex-col overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f4faf8] to-[#eef4f1]" />
        <SiteHeader />

        <div className="flex flex-1 items-center justify-center overflow-x-hidden px-4 py-8 md:py-12">
          <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col items-center gap-10 md:flex-row md:items-center md:gap-16">
            <div className="order-2 w-full min-w-0 md:order-1 md:flex-1">
              <div className="mb-3 flex w-full justify-center md:justify-start">
                <BrandLogo size="lg" href={undefined} />
              </div>
              <h1 className="mt-2 w-full break-words text-balance text-center text-2xl font-semibold leading-snug text-ink sm:text-3xl md:text-left md:text-4xl">
                {locale === "ar"
                  ? "تنظيف فوق صوتي للتقويم والواقيات"
                  : "Ultrasonic clean for aligners & night guards"}
              </h1>
              <p className="mt-3 w-full break-words text-center text-sm text-ink-mute md:text-left md:text-base">
                {locale === "ar"
                  ? "تقنية سريرية في المنزل. ادفع عند الاستلام في كل الإمارات."
                  : "Clinic-grade technology at home. Cash on delivery across the UAE."}
              </p>
              <p className="mt-5 flex w-full flex-wrap items-baseline justify-center gap-2.5 md:justify-start">
                <span className="text-3xl font-bold text-aqua-deep">{formatAed(PRICE)}</span>
                <span className="text-sm text-ink-mute line-through">{formatAed(COMPARE)}</span>
                <span className="rounded-full bg-aqua/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-aqua-deep">
                  COD
                </span>
              </p>
              <div className="mt-8 flex w-full flex-col items-center gap-3 md:flex-row md:items-start">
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
                  {locale === "ar" ? "تفاصيل المنتج" : "See product details"}
                </Link>
              </div>
            </div>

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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST ─── */}
      <section className="border-y border-ink/8 bg-white/80">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-4 py-6 sm:grid-cols-3 sm:gap-6 md:px-8 md:py-8">
          {trustItems.map(([Icon, label], i) => {
            const I = Icon as typeof IconTruck;
            return (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl bg-aqua/5 px-4 py-3 text-sm font-medium text-ink-soft"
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

      {/* ─── BENEFITS ─── */}
      <section className="section-pad">
        <Reveal>
          <h2 className="text-center font-display text-3xl text-ink md:text-4xl">
            {locale === "ar" ? "لماذا بودسمايل" : "Why Podsmile"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink-mute md:text-base">
            {locale === "ar"
              ? "فوائد واضحة لروتين تقويم وواقيات أنظف."
              : "Clear benefits for a cleaner aligner and guard routine."}
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 80}>
              <article className="overflow-hidden rounded-[1.4rem] bg-white/70 shadow-soft">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={b.img}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl text-ink">{b.title}</h3>
                  <p className="mt-2 text-sm text-ink-mute">{b.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── AUTHORITY ─── */}
      <section className="border-y border-ink/8 bg-white/50">
        <div className="section-pad">
          <Reveal>
            <h2 className="text-center font-display text-3xl text-ink md:text-4xl">
              {t("dentistsTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink-mute md:text-base">
              {t("dentistsSub")}
            </p>
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-6 md:mt-10 md:gap-10">
            {DOCTORS.map((doc) => {
              const name = locale === "ar" ? doc.nameAr : doc.nameEn;
              const title = locale === "ar" ? doc.titleAr : doc.titleEn;
              return (
                <div key={doc.src} className="flex w-28 flex-col items-center gap-2.5 md:w-32">
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border border-ink/10 bg-[#F2FBF8] shadow-soft md:h-28 md:w-28">
                    <Image src={doc.src} alt={name} fill className="object-cover" sizes="112px" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium leading-snug text-ink">{name}</p>
                    <p className="mt-0.5 text-xs text-ink-mute">{title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── ONE VIDEO (slot 7 — last product video) ─── */}
      <section className="section-pad">
        <Reveal>
          <h2 className="text-center font-display text-3xl text-ink md:text-4xl">
            {locale === "ar" ? "شاهد بودسمايل أثناء العمل" : "See Podsmile in action"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink-mute">
            {locale === "ar"
              ? "فيديو واحد يوضح الروتين والنتيجة."
              : "One video that shows the ritual and the result."}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mx-auto mt-8 max-w-3xl">
            <VideoSlot
              slot={7}
              className="w-full shadow-lift sm:rounded-[1.6rem]"
              label={locale === "ar" ? "فيديو المنتج" : "Product video"}
            />
          </div>
        </Reveal>
      </section>

      {/* ─── CTA ─── */}
      <section className="mx-auto max-w-6xl px-4 pb-28 md:px-8 md:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-aqua-bright via-aqua-deep to-ink px-6 py-10 text-pearl shadow-lift md:rounded-[2rem] md:px-14 md:py-16">
            <p className="relative font-display text-3xl md:text-5xl">
              {locale === "ar" ? "جاهز لتجربة أوضح؟" : "Ready for a clearer routine?"}
            </p>
            <p className="relative mt-4 max-w-lg text-pearl/80">
              {locale === "ar"
                ? "اطلب الآن وادفع عند الاستلام في الإمارات."
                : "Order now and pay on delivery across the UAE."}
            </p>
            <div className="relative mt-8 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={buyKitCod}
                className="rounded-full bg-pearl px-7 py-3.5 text-sm font-semibold text-ink shadow-soft transition active:scale-[0.98]"
              >
                {t("buyCod")} — {formatAed(PRICE)}
              </button>
              <Link
                href="/product"
                className="rounded-full border border-pearl/40 bg-white/10 px-6 py-3.5 text-center text-sm font-semibold text-pearl backdrop-blur transition"
              >
                {locale === "ar" ? "صفحة المنتج" : "Product page"}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <StickyCodBar price={PRICE} compareAt={COMPARE} />
    </main>
  );
}
