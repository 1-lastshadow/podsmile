"use client";

import Image from "next/image";
import Link from "next/link";
import { IconCart } from "@/components/icons";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const { t, toggleLocale } = useI18n();
  const { count, setOpen, openCheckout, items } = useCart();

  return (
    <header
      className={
        solid
          ? "sticky top-0 z-30 border-b border-ink/8 bg-pearl/95 backdrop-blur"
          : "absolute inset-x-0 top-0 z-30"
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/brand/mark.webp"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
            {t("brand")}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-soft lg:flex">
          <Link href="/product" className="hover:text-aqua-deep">
            {t("navProduct")}
          </Link>
          <a href="/#how" className="hover:text-aqua-deep">
            {t("navHow")}
          </a>
          <a href="/#reviews" className="hover:text-aqua-deep">
            {t("navReviews")}
          </a>
          <a href="/#faq" className="hover:text-aqua-deep">
            {t("navFaq")}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink-soft"
          >
            {t("langSwitch")}
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative rounded-full border border-ink/10 bg-white/70 p-2 text-ink"
            aria-label={t("cart")}
          >
            <IconCart />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-aqua px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            onClick={() => {
              if (items.length > 0) openCheckout();
              else setOpen(true);
            }}
            className="hidden rounded-full bg-gradient-to-r from-aqua-bright to-aqua-deep px-4 py-2 text-sm font-semibold text-white shadow-md shadow-aqua/25 sm:inline-flex"
          >
            {t("orderCod")}
          </button>
        </div>
      </div>
    </header>
  );
}
