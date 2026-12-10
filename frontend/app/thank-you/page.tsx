import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { brand, market } from "@/lib/config";

type Props = {
  searchParams: Promise<{ code?: string }>;
};

export default async function ThankYouPage({ searchParams }: Props) {
  const { code } = await searchParams;

  return (
    <main className="min-h-[100svh]">
      <SiteHeader />
      <div className="mx-auto flex min-h-[100svh] max-w-xl flex-col justify-center px-5 pb-20 pt-24 md:px-8">
        <p className="animate-rise text-sm font-medium uppercase tracking-[0.18em] text-aqua">
          Order received
        </p>
        <h1 className="animate-rise mt-3 font-display text-4xl text-ink md:text-5xl">
          Thank you
        </h1>
        <p
          className="animate-rise mt-4 text-ink-soft"
          style={{ animationDelay: "80ms" }}
        >
          {brand} will confirm your COD order by phone. {market.shippingNote}.
        </p>
        {code ? (
          <p
            className="animate-rise mt-8 rounded-2xl bg-white/70 px-4 py-3 font-medium text-ink shadow-lift"
            style={{ animationDelay: "140ms" }}
          >
            Order code: <span className="text-aqua-deep">{code}</span>
          </p>
        ) : null}
        <Link
          href="/"
          className="animate-rise mt-10 inline-flex w-fit rounded-2xl bg-aqua px-5 py-3 text-sm font-semibold text-white"
          style={{ animationDelay: "200ms" }}
        >
          Back home
        </Link>
      </div>
    </main>
  );
}
