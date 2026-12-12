"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { useI18n } from "@/lib/i18n";
import { market } from "@/lib/config";

function ThankYouInner() {
  const { t } = useI18n();
  const params = useSearchParams();
  const code = params.get("code");

  return (
    <div className="mx-auto flex min-h-[80svh] max-w-xl flex-col justify-center px-5 pb-20 pt-10 md:px-8">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-aqua">
        {t("riskFree")}
      </p>
      <h1 className="mt-3 font-display text-4xl text-ink md:text-5xl">
        {t("brand")}
      </h1>
      <p className="mt-4 text-ink-soft">
        {market.shippingNote}
      </p>
      {code ? (
        <p className="mt-8 rounded-2xl bg-white/70 px-4 py-3 font-medium text-ink shadow-lift">
          {code}
        </p>
      ) : null}
      <Link
        href="/"
        className="mt-10 inline-flex w-fit rounded-2xl bg-aqua px-5 py-3 text-sm font-semibold text-white"
      >
        {t("continueShopping")}
      </Link>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <main className="min-h-[100svh]">
      <SiteHeader solid />
      <Suspense>
        <ThankYouInner />
      </Suspense>
    </main>
  );
}
