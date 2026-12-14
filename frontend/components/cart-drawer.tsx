"use client";

import Image from "next/image";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

export function CartDrawer() {
  const { items, total, open, setOpen, updateQty, removeItem, openCheckout } = useCart();
  const { t, dir } = useI18n();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] animate-fade-in"
        aria-label="Close cart"
        onClick={() => setOpen(false)}
      />
      <aside
        className={`absolute top-0 flex h-full w-full max-w-md flex-col bg-pearl shadow-lift animate-slide-in pb-[env(safe-area-inset-bottom)] ${
          dir === "rtl" ? "left-0" : "right-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3.5 sm:px-5 sm:py-4">
          <h2 className="font-display text-xl text-ink">{t("cart")}</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-sm text-ink-mute hover:bg-ink/5"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          {items.length === 0 ? (
            <p className="text-sm text-ink-mute">{t("cartEmpty")}</p>
          ) : (
            <>
              <p className="mb-4 rounded-xl bg-aqua/10 px-3 py-2 text-xs font-medium text-aqua-deep">
                {t("unlockedFreeDelivery")}
              </p>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.sku} className="flex gap-3 border-b border-ink/8 pb-4">
                    <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-white shadow-soft">
                      <Image src={item.image} alt="" fill className="object-cover" sizes="80px" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-ink">{item.name}</p>
                      {item.color ? (
                        <p className="text-xs text-ink-mute">{item.color}</p>
                      ) : null}
                      <p className="mt-1 text-sm text-aqua-deep">{formatAed(item.price)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex h-8 items-center rounded-full border border-ink/15">
                          <button
                            type="button"
                            className="px-2.5 text-ink-mute"
                            onClick={() => updateQty(item.sku, Math.max(1, item.quantity - 1))}
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                          <button
                            type="button"
                            className="px-2.5 text-ink-mute"
                            onClick={() => updateQty(item.sku, Math.min(10, item.quantity + 1))}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="text-xs text-ink-mute underline"
                          onClick={() => removeItem(item.sku)}
                        >
                          {t("remove")}
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="border-t border-ink/10 px-4 py-4 sm:px-5">
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-ink-mute">{t("delivery")}</span>
            <span className="font-medium text-aqua">{t("free")}</span>
          </div>
          <div className="mb-3 flex justify-between text-sm">
            <span className="text-ink-mute">{t("total")}</span>
            <span className="font-semibold text-ink">{formatAed(total)}</span>
          </div>
          <p className="mb-3 text-center text-xs text-ink-mute">{t("noCardCod")}</p>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={openCheckout}
            className="block w-full rounded-full bg-aqua py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-aqua/25 transition hover:bg-aqua-deep disabled:opacity-50"
          >
            {t("checkoutTitle")}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-2 w-full py-2 text-center text-sm text-ink-mute"
          >
            {t("continueShopping")}
          </button>
        </div>
      </aside>
    </div>
  );
}
