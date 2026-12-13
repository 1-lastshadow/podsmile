"use client";

import { CheckoutForm } from "@/components/checkout-form";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";

export function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, items } = useCart();
  const { t, dir } = useI18n();

  if (!checkoutOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-ink/50 backdrop-blur-[3px] animate-fade-in"
        aria-label={t("closeCheckout")}
        onClick={() => setCheckoutOpen(false)}
      />
      <div
        className={`relative z-10 w-full max-w-md animate-rise-fast rounded-t-3xl bg-white p-5 shadow-lift sm:rounded-3xl sm:p-6 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="checkout-title" className="font-display text-2xl text-ink">
            {t("checkoutTitle")}
          </h2>
          <button
            type="button"
            onClick={() => setCheckoutOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-mute hover:bg-ink/5"
            aria-label={t("closeCheckout")}
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-ink-mute">{t("cartEmpty")}</p>
        ) : (
          <CheckoutForm compact />
        )}
      </div>
    </div>
  );
}
