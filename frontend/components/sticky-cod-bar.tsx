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

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-pearl/95 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-ink">{formatAed(price)}</p>
          {compareAt ? (
            <p className="text-xs text-ink-mute line-through">{formatAed(compareAt)}</p>
          ) : null}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              if (items.length === 0) {
                addItem({
                  sku: "ULTRA-POD-KIT",
                  name: "Podsmile Pod Kit",
                  price,
                  image: "/images/pod-white.webp",
                });
              }
              setOpen(true);
            }}
            className="rounded-full border border-ink/15 px-3 py-2.5 text-xs font-semibold text-ink"
          >
            {t("cart")}
          </button>
          <button
            type="button"
            onClick={() => {
              if (items.length === 0) {
                addItem({
                  sku: "ULTRA-POD-KIT",
                  name: "Podsmile Pod Kit",
                  price,
                  image: "/images/pod-white.webp",
                });
              }
              openCheckout();
            }}
            className="rounded-full bg-aqua px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-aqua/30"
          >
            {t("buyCod")}
          </button>
        </div>
      </div>
    </div>
  );
}
