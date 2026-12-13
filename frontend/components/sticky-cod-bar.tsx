"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

type Props = {
  price: number;
  compareAt?: number | null;
};

export function StickyCodBar({ price, compareAt }: Props) {
  const { t } = useI18n();
  const { setOpen, addItem } = useCart();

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
              addItem({
                sku: "ULTRA-POD-KIT-WHITE",
                name: "Iasoonic Pod Kit",
                price,
                image: "/images/pod-white.webp",
              });
              setOpen(true);
            }}
            className="rounded-full border border-ink/15 px-3 py-2.5 text-xs font-semibold text-ink"
          >
            {t("cart")}
          </button>
          <Link
            href="/checkout"
            className="rounded-full bg-aqua px-4 py-2.5 text-xs font-semibold text-white"
          >
            {t("buyCod")}
          </Link>
        </div>
      </div>
    </div>
  );
}
