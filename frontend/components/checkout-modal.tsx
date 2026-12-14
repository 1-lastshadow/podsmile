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
        className={`relative z-10 flex max-h-[92svh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift sm:max-h-[90svh] sm:rounded-3xl ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-ink/8 px-5 py-4 sm:px-6">
          <h2 id="checkout-title" className="font-display text-xl text-ink sm:text-2xl">
            {t("checkoutTitle")}
          </h2>
          <button
            type="button"
            onClick={() => setCheckoutOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-mute hover:bg-ink/5"
            aria-label={t("closeCheckout")}
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-mute">{t("cartEmpty")}</p>
          ) : (
            <CheckoutForm compact />
          )}
        </div>
      </div>
    </div>
  );
}
