"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckoutForm } from "@/components/checkout-form";
import { SiteHeader } from "@/components/site-header";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";

export default function CheckoutPage() {
  const { t } = useI18n();
  const { items, openCheckout, setOpen } = useCart();
  const router = useRouter();

  // Prefer Menan-style modal when cart has items
  useEffect(() => {
    if (items.length > 0) {
      setOpen(false);
      openCheckout();
      router.replace("/");
    }
  }, [items.length, openCheckout, setOpen, router]);

  return (
    <main className="min-h-[100svh]">
      <SiteHeader solid />
      <div className="mx-auto max-w-md px-5 pb-20 pt-10 md:px-8">
        <h1 className="font-display text-3xl text-ink">{t("checkoutTitle")}</h1>
        <p className="mt-2 text-sm text-ink-mute">{t("noCardCod")}</p>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white/80 p-6 text-center shadow-lift">
            <p className="text-ink-mute">{t("cartEmpty")}</p>
            <Link
              href="/product"
              className="mt-6 inline-flex rounded-full bg-aqua px-6 py-3 text-sm font-semibold text-white"
            >
              {t("navProduct")}
            </Link>
          </div>
        ) : (
          <div className="mt-8 rounded-3xl bg-white p-5 shadow-lift md:p-6">
            <CheckoutForm />
          </div>
        )}

        <p className="mt-6 text-center text-sm text-ink-mute">
          <Link href="/" className="underline-offset-4 hover:underline">
            {t("continueShopping")}
          </Link>
        </p>
      </div>
    </main>
  );
}
