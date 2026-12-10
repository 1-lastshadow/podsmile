import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { StickyCodBar } from "@/components/sticky-cod-bar";
import { fetchProduct } from "@/lib/api";
import { brand, heroSku, market } from "@/lib/config";
import { fallbackHeroProduct } from "@/lib/fallback-catalog";
import { formatAed } from "@/lib/utils";

async function loadHero() {
  try {
    return await fetchProduct(heroSku);
  } catch {
    return fallbackHeroProduct;
  }
}

const cleans = [
  "Clear aligners",
  "Retainers (clear & Hawley)",
  "Night guards / bite guards",
  "Mouthguards",
  "Denture pieces (compact)",
  "Toothbrush heads",
];

const steps = [
  {
    n: "01",
    title: "Fill with water",
    body: "Add water to the stainless tank and plug in the pod.",
  },
  {
    n: "02",
    title: "Drop your appliance",
    body: "Place aligners, retainer, or night guard inside. Add a tablet if you like.",
  },
  {
    n: "03",
    title: "Close & run",
    body: "Secure the lid and start a ~5 minute ultrasonic cycle.",
  },
  {
    n: "04",
    title: "Rinse & wear",
    body: "Lift out a clearer, fresher appliance — ready for Dubai days and nights.",
  },
];

const faqs = [
  {
    q: "Is a tablet alone enough?",
    a: "Tablets help on the surface. Ultrasonic cavitation reaches crevices brushing and soaking miss — especially cloudy aligner haze.",
  },
  {
    q: "Will it scratch my aligners?",
    a: "No. Ultrasonic cleaning is non-abrasive. It uses micro-bubbles, not bristles, so clear plastic stays smoother longer.",
  },
  {
    q: "Does it work for Invisalign-style trays?",
    a: "Yes — designed for clear aligners, retainers, and night guards used across the UAE.",
  },
  {
    q: "Why not UV light?",
    a: "UV struggles in cloudy water and can’t reach every surface. Ultrasonic energy cleans mechanically across the whole appliance.",
  },
  {
    q: "Can I clean two pieces at once?",
    a: "Yes — the tank is sized for paired trays or a retainer set in one cycle.",
  },
  {
    q: "How do I pay?",
    a: "Cash on delivery across the UAE. Inspect on arrival, then pay the courier.",
  },
];

const reviews = [
  {
    name: "Sara M. · Dubai Marina",
    text: "My trays looked cloudy after a week. One cycle and they looked new again. COD made trying it easy.",
  },
  {
    name: "Omar K. · JLT",
    text: "Night guard smell is gone. Compact enough for my bathroom shelf — runs quietly.",
  },
  {
    name: "Layla H. · Abu Dhabi",
    text: "Ordered for my retainer. Delivery was fast and paying on delivery felt safe.",
  },
];

export default async function HomePage() {
  const product = await loadHero();
  const price = Number(product.price_aed);
  const compare = product.compare_at_aed ? Number(product.compare_at_aed) : null;

  return (
    <main className="pb-24 md:pb-0">
      {/* HERO — one composition, brand first, full-bleed visual */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/pod-hero.jpg"
            alt="Iasoonic ultrasonic cleaner pod"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pearl via-pearl/85 to-pearl/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-pearl via-transparent to-pearl/40" />
        </div>
        <SiteHeader />
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-24">
          <div className="max-w-xl animate-rise">
            <p className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl md:text-7xl">
              {brand}
            </p>
            <h1 className="mt-5 max-w-md text-lg text-ink-soft sm:text-xl">
              Ultrasonic clean for aligners, retainers & night guards — built for Dubai life.
            </h1>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink-mute">
              <span className="text-base font-semibold text-aqua-deep">{formatAed(price)}</span>
              {compare ? (
                <span className="line-through">{formatAed(compare)}</span>
              ) : null}
              <span>· {market.paymentNote}</span>
            </p>
            <p className="mt-1 text-sm text-ink-mute">{market.shippingNote}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/checkout"
                className="rounded-full bg-aqua px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-aqua-deep"
              >
                Order with COD
              </Link>
              <a
                href="#how"
                className="rounded-full border border-ink/15 bg-white/50 px-5 py-3.5 text-sm font-medium text-ink-soft backdrop-blur"
              >
                See how it works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-ink/8 bg-white/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 text-center text-sm font-medium text-ink-soft sm:grid-cols-3 md:px-8">
          <p>42,000 Hz ultrasonic clean</p>
          <p>Free UAE delivery</p>
          <p>Pay cash on delivery</p>
        </div>
      </section>

      {/* Problem / solution */}
      <section className="section-pad">
        <h2 className="font-display text-3xl text-ink md:text-5xl">
          Cloudy trays. Stubborn odor. Daily friction.
        </h2>
        <p className="mt-4 max-w-2xl text-ink-mute">
          Soaking alone leaves haze in the grooves. Brushing scratches clear plastic.
          Iasoonic uses clinical-style ultrasonic cavitation for a deeper, gentler clean.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ["Your problem", "Bacteria film and cloudy build-up on appliances you wear for hours."],
            ["Our solution", "High-frequency ultrasonic waves + optional tablet boost."],
            ["The result", "Clearer appliances, fresher feel, a simple nightly ritual."],
          ].map(([title, body]) => (
            <div key={title} className="border-t border-aqua/40 pt-5">
              <h3 className="font-display text-xl text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink-mute">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lifestyle + what it cleans */}
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-8 md:grid-cols-2 md:px-8 md:py-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] shadow-lift">
            <Image
              src="/images/lifestyle.jpg"
              alt="Aligners beside Iasoonic pod"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">What it cleans</h2>
            <p className="mt-3 text-ink-mute">
              Engineered for oral appliances — not a generic jewelry gadget.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {cleans.map((item) => (
                <li key={item} className="border-l-2 border-gold/70 pl-4 text-ink-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section-pad">
        <h2 className="font-display text-3xl text-ink md:text-5xl">How it works</h2>
        <p className="mt-3 max-w-xl text-ink-mute">
          Four steps. About five minutes. No abrasive scrubbing.
        </p>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="relative">
              <p className="font-display text-4xl text-aqua/35">{s.n}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-mute">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-[1.4rem] bg-ink px-6 py-8 text-pearl md:px-10">
          <p className="font-display text-2xl md:text-3xl">
            Ultrasonic waves → nano-bubbles → microscopic clean.
          </p>
          <p className="mt-3 max-w-2xl text-sm text-pearl/75">
            Cavitation bursts lift plaque film and residue from hard-to-reach areas —
            the same principle clinics have trusted for decades, sized for home use.
          </p>
        </div>
      </section>

      {/* Specs + kit */}
      <section id="details" className="border-y border-ink/8 bg-white/40">
        <div className="section-pad grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">Kit includes</h2>
            <ul className="mt-8 space-y-3">
              {product.includes.map((item) => (
                <li key={item} className="flex gap-3 text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative mt-10 aspect-square max-w-sm overflow-hidden rounded-[1.4rem] shadow-soft">
              <Image
                src="/images/tablets.jpg"
                alt="Iasoonic cleaning tablets"
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-ink md:text-4xl">Tech specs</h2>
            <dl className="mt-8 space-y-4 text-sm">
              {[
                ["Frequency", "42,000 Hz ultrasound"],
                ["Tank", "Stainless steel · ~150ml"],
                ["Size", "Compact bedside footprint"],
                ["Power", "USB / wall adapter"],
                ["Cycle", "~5 minutes typical"],
                ["Market", "UAE COD fulfilment"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3"
                >
                  <dt className="text-ink-mute">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-xs text-ink-mute">
              Consult your physician if you have a pacemaker or implantable electronic device.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-pad">
        <h2 className="font-display text-3xl text-ink md:text-5xl">Loved in the Emirates</h2>
        <p className="mt-3 text-ink-mute">Early customer notes from UAE COD orders.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <blockquote
              key={r.name}
              className="rounded-[1.4rem] bg-white/70 p-6 shadow-soft"
            >
              <p className="text-ink-soft">“{r.text}”</p>
              <footer className="mt-4 text-sm font-medium text-ink">{r.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-pad pt-0">
        <h2 className="font-display text-3xl text-ink md:text-5xl">FAQ</h2>
        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none font-medium text-ink marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-aqua transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm text-ink-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-aqua-deep to-ink px-8 py-12 text-pearl md:px-14 md:py-16">
          <p className="font-display text-3xl md:text-5xl">{brand}</p>
          <p className="mt-4 max-w-lg text-pearl/80">
            Free UAE shipping. Pay only when it arrives. Start cleaner aligner days tonight.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/checkout"
              className="rounded-full bg-pearl px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-white"
            >
              Checkout — {formatAed(price)} COD
            </Link>
            <span className="text-sm text-pearl/65">{market.guarantee}</span>
          </div>
        </div>
      </section>

      <StickyCodBar price={price} compareAt={compare} />
    </main>
  );
}
