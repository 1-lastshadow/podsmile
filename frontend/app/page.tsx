import Link from "next/link";
import { HeroPod } from "@/components/hero-pod";
import { SiteHeader } from "@/components/site-header";
import { fetchProduct } from "@/lib/api";
import { brand, heroSku, market } from "@/lib/config";
import { fallbackHeroProduct } from "@/lib/fallback-catalog";
import { formatKwd } from "@/lib/utils";

async function loadHero() {
  try {
    return await fetchProduct(heroSku);
  } catch {
    return fallbackHeroProduct;
  }
}

export default async function HomePage() {
  const product = await loadHero();
  const price = Number(product.price_kwd);

  return (
    <main>
      <section className="relative min-h-[100svh] overflow-hidden">
        <SiteHeader />
        <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-8 px-5 pb-16 pt-24 md:grid-cols-2 md:gap-10 md:px-8 md:pb-20 md:pt-20">
          <div className="animate-rise order-2 md:order-1">
            <p className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
              {brand}
            </p>
            <h1 className="mt-5 max-w-md text-lg text-ink-soft sm:text-xl">
              Ultrasonic cleaner pod for retainers, aligners, and night guards.
            </h1>
            <p className="mt-3 text-sm text-ink-mute">
              {formatKwd(price)} · {market.paymentNote} · {market.shippingNote}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/checkout"
                className="rounded-2xl bg-aqua px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-aqua-deep"
              >
                Order with COD
              </Link>
              <a
                href="#details"
                className="rounded-2xl px-4 py-3.5 text-sm font-medium text-ink-soft underline-offset-4 hover:underline"
              >
                What’s included
              </a>
            </div>
          </div>
          <div className="animate-rise order-1 md:order-2" style={{ animationDelay: "120ms" }}>
            <HeroPod />
          </div>
        </div>
      </section>

      <section id="details" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <h2 className="font-display text-3xl text-ink md:text-4xl">What’s in the kit</h2>
        <p className="mt-3 max-w-xl text-ink-mute">{product.description}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {product.includes.map((item) => (
            <li
              key={item}
              className="border-l-2 border-aqua/50 pl-4 text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Link
            href="/checkout"
            className="inline-flex rounded-2xl bg-ink px-6 py-3.5 text-sm font-semibold text-foam transition hover:bg-ink-soft"
          >
            Checkout — pay on delivery
          </Link>
        </div>
      </section>
    </main>
  );
}
