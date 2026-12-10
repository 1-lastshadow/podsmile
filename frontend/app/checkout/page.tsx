import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";
import { SiteHeader } from "@/components/site-header";
import { TrackViewContent } from "@/components/track-view-content";
import { fetchProduct } from "@/lib/api";
import { brand, heroSku } from "@/lib/config";
import { fallbackHeroProduct } from "@/lib/fallback-catalog";

async function loadHero() {
  try {
    return await fetchProduct(heroSku);
  } catch {
    return fallbackHeroProduct;
  }
}

export default async function CheckoutPage() {
  const product = await loadHero();

  return (
    <main className="min-h-[100svh]">
      <div className="relative">
        <SiteHeader />
      </div>
      <div className="mx-auto max-w-xl px-5 pb-20 pt-28 md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-aqua">
          UAE · COD checkout
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">{brand}</h1>
        <p className="mt-2 text-ink-mute">
          Confirm your Dubai / UAE details — pay when your order arrives.
        </p>
        <TrackViewContent
          name={product.name}
          sku={product.sku}
          value={Number(product.price_aed)}
          currency="AED"
        />
        <div className="mt-10 rounded-[1.6rem] bg-white/70 p-5 shadow-lift backdrop-blur md:p-7">
          <CheckoutForm product={product} />
        </div>
        <p className="mt-6 text-center text-sm text-ink-mute">
          <Link href="/" className="underline-offset-4 hover:underline">
            Back to storefront
          </Link>
        </p>
      </div>
    </main>
  );
}
