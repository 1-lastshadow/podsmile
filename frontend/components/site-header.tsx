"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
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
          ? "sticky top-0 z-30 border-b border-ink/8 bg-pearl/95 backdrop-blur-md"
          : "absolute inset-x-0 top-0 z-30"
      }
    >
      <div className="relative mx-auto grid h-16 max-w-6xl grid-cols-3 items-center px-4 md:h-[4.25rem] md:px-8">
        {/* Left */}
        <div className="flex items-center justify-start gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-ink-soft shadow-soft backdrop-blur sm:px-3 sm:text-xs"
          >
            {t("langSwitch")}
          </button>
          <nav className="ms-2 hidden items-center gap-5 text-sm font-medium text-ink-soft lg:flex">
            <Link href="/product" className="hover:text-aqua-deep">
              {t("navProduct")}
            </Link>
            <a href="/#how" className="hover:text-aqua-deep">
              {t("navHow")}
            </a>
            <a href="/#reviews" className="hover:text-aqua-deep">
              {t("navReviews")}
            </a>
          </nav>
        </div>

        {/* Center logo */}
        <div className="flex items-center justify-center">
          <BrandLogo size="md" />
        </div>

        {/* Right */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative rounded-full border border-ink/10 bg-white/80 p-2.5 text-ink shadow-soft backdrop-blur"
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
