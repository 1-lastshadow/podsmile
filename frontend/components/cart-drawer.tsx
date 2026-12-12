"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { formatAed } from "@/lib/utils";

export function CartDrawer() {
  const { items, total, open, setOpen, updateQty, removeItem } = useCart();
  const { t, dir } = useI18n();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        aria-label="Close cart"
        onClick={() => setOpen(false)}
      />
      <aside
        className={`absolute top-0 flex h-full w-full max-w-md flex-col bg-pearl shadow-lift ${
          dir === "rtl" ? "left-0" : "right-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-xl text-ink">{t("cart")}</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full px-3 py-1 text-sm text-ink-mute hover:bg-ink/5"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="text-sm text-ink-mute">{t("cartEmpty")}</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.sku} className="flex gap-3 border-b border-ink/8 pb-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-white">
                    <Image src={item.image} alt="" fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    {item.color ? (
                      <p className="text-xs text-ink-mute">{item.color}</p>
                    ) : null}
                    <p className="mt-1 text-sm text-aqua-deep">{formatAed(item.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={item.quantity}
                        onChange={(e) =>
                          updateQty(item.sku, Number(e.target.value) || 1)
                        }
                        className="w-16 rounded-lg border border-ink/10 bg-white px-2 py-1 text-sm"
                      />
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
          )}
        </div>

        <div className="border-t border-ink/10 px-5 py-4">
          <div className="mb-3 flex justify-between text-sm">
            <span className="text-ink-mute">{t("total")}</span>
            <span className="font-semibold text-ink">{formatAed(total)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-aqua py-3 text-center text-sm font-semibold text-white"
          >
            {t("checkout")}
          </Link>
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
