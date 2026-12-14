"use client";

import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

type Props = {
  price: number;
  compareAt?: number | null;
};

export function StickyCodBar({ price, compareAt }: Props) {
  const { t } = useI18n();
  const { setOpen, addItem, openCheckout, items } = useCart();

  function ensureItem() {
    if (items.length === 0) {
      addItem({
        sku: "ULTRA-POD-KIT",
        name: "Podsmile Pod Kit",
        price,
        image: "/images/pod-white.webp",
      });
    }
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-pearl/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg flex-col gap-2.5 px-4 py-3">
        <div className="flex items-baseline justify-center gap-2">
          <p className="text-base font-bold text-ink">{formatAed(price)}</p>
          {compareAt ? (
            <p className="text-xs text-ink-mute line-through">{formatAed(compareAt)}</p>
          ) : null}
          <span className="rounded-full bg-aqua/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-aqua-deep">
            COD
          </span>
        </div>
        <div className="grid grid-cols-[1fr_1.6fr] gap-2">
          <button
            type="button"
            onClick={() => {
              ensureItem();
              setOpen(true);
            }}
            className="rounded-full border border-ink/15 bg-white py-3.5 text-sm font-semibold text-ink shadow-soft"
          >
            {t("cart")}
          </button>
          <button
            type="button"
            onClick={() => {
              ensureItem();
              openCheckout();
            }}
            className="rounded-full bg-gradient-to-r from-aqua-bright to-aqua-deep py-3.5 text-sm font-bold text-white shadow-lg shadow-aqua/35"
          >
            {t("buyCod")}
          </button>
        </div>
      </div>
    </div>
  );
}
