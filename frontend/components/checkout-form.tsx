"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createOrder } from "@/lib/api";
import { useCart, type CartItem } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { normalizePhoneInput, phoneLooksPlausible } from "@/lib/phone";
import {
  readUtm,
  trackInitiateCheckout,
  trackPurchase,
} from "@/lib/tracking";
import { cn, formatAed } from "@/lib/utils";

const fieldClass = cn(
  "w-full rounded-xl border border-ink/12 bg-white px-3.5 py-3 text-ink outline-none transition",
  "placeholder:text-ink-mute/60 focus:border-aqua focus:ring-4 focus:ring-aqua/15"
);

const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
];

function guessEmirate(city: string): string {
  const c = city.toLowerCase();
  for (const e of EMIRATES) {
    if (c.includes(e.toLowerCase())) return e;
  }
  if (c.includes("دبي") || c.includes("dubai")) return "Dubai";
  if (c.includes("أبوظبي") || c.includes("ابوظبي") || c.includes("abu")) return "Abu Dhabi";
  if (c.includes("الشارقة") || c.includes("sharjah")) return "Sharjah";
  return "Dubai";
}

type Props = {
  items?: CartItem[];
  onSuccess?: () => void;
  compact?: boolean;
};

export function CheckoutForm({ items: itemsProp, onSuccess, compact }: Props) {
  const router = useRouter();
  const { t } = useI18n();
  const cart = useCart();
  const items = itemsProp ?? cart.items;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phone, setPhone] = useState("");

  const total = useMemo(
    () => items.reduce((s, i) => s + i.price * i.quantity, 0),
    [items]
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError(t("cartEmpty"));
      return;
    }

    const digits = phone.replace(/\D/g, "");
    const phoneFull =
      digits.startsWith("971")
        ? `+${digits}`
        : digits.startsWith("0")
          ? `+971${digits.slice(1)}`
          : `+971${digits}`;

    if (!phoneLooksPlausible(phoneFull) && !phoneLooksPlausible(phone)) {
      setError(t("mobileHint"));
      return;
    }

    const form = new FormData(e.currentTarget);
    const first = String(form.get("first_name") || "").trim();
    const last = String(form.get("last_name") || "").trim();
    const city = String(form.get("city") || "").trim();
    const customerName = [first, last].filter(Boolean).join(" ");
    const emirate = guessEmirate(city);
    const utm = readUtm();
    const landing =
      typeof window !== "undefined" ? window.location.pathname : "/";

    trackInitiateCheckout({
      content_ids: items.map((i) => i.sku),
      value: total,
      currency: "AED",
      quantity: items.reduce((s, i) => s + i.quantity, 0),
    });

    setBusy(true);
    try {
      let lastCode = "";
      let lastTotal = total;
      let lastCurrency = "AED";

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const extras =
          items.length > 1
            ? `Cart: ${items.map((x) => `${x.name}×${x.quantity}`).join(", ")}`
            : undefined;
        const order = await createOrder({
          customer_name: customerName,
          phone: phoneFull,
          governorate: emirate,
          area: city,
          address_line: city,
          notes: extras,
          product_sku: item.sku.replace(/-WHITE$|-BLUE$/, "") || item.sku,
          quantity: item.quantity,
          landing_path: landing,
          ...utm,
        });
        lastCode = order.public_code;
        lastTotal = Number(order.total_amount);
        lastCurrency = order.currency;
      }

      trackPurchase({
        content_ids: items.map((i) => i.sku),
        value: lastTotal,
        currency: lastCurrency,
        order_id: lastCode,
      });

      cart.clear();
      cart.setCheckoutOpen(false);
      onSuccess?.();
      router.push(`/thank-you?code=${encodeURIComponent(lastCode)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place order");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Order summary — Menan style */}
      <div className="rounded-2xl bg-pearl-deep/70 px-4 py-3 text-sm">
        {items.map((item) => (
          <div key={item.sku} className="flex justify-between gap-3 py-1">
            <span className="text-ink-soft">
              {item.name}
              {item.color ? ` · ${item.color}` : ""} · {item.quantity}×
            </span>
            <span className="shrink-0 font-medium text-ink">
              {formatAed(item.price * item.quantity)}
            </span>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t border-ink/10 pt-2 text-ink-mute">
          <span>{t("delivery")}</span>
          <span className="font-medium text-aqua">{t("free")}</span>
        </div>
        <div className="mt-1 flex justify-between text-base font-semibold">
          <span>{t("total")}</span>
          <span className="text-aqua-deep">{formatAed(total)}</span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-ink-soft">{t("firstName")}</span>
          <input
            name="first_name"
            required
            minLength={2}
            autoComplete="given-name"
            className={fieldClass}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-ink-soft">{t("lastName")}</span>
          <input name="last_name" autoComplete="family-name" className={fieldClass} />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-ink-soft">{t("cityArea")}</span>
        <input
          name="city"
          required
          minLength={2}
          autoComplete="address-level2"
          className={fieldClass}
          placeholder={t("cityPlaceholder")}
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-ink-soft">
          {t("mobileNumber")} <span className="text-aqua">*</span>
        </span>
        <div className="flex gap-2">
          <span className="flex items-center rounded-xl border border-ink/12 bg-pearl-deep/50 px-3 text-sm font-medium text-ink-soft">
            +971
          </span>
          <input
            value={phone}
            onChange={(e) => setPhone(normalizePhoneInput(e.target.value))}
            required
            inputMode="tel"
            autoComplete="tel"
            className={fieldClass}
            placeholder={t("mobilePlaceholder")}
          />
        </div>
        <span className="text-xs text-ink-mute">{t("mobileHint")}</span>
      </label>

      <p className="text-xs leading-relaxed text-ink-mute">{t("callConfirm")}</p>
      <p className="text-xs leading-relaxed text-ink-mute">{t("agreeTerms")}</p>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={busy || items.length === 0}
        className={cn(
          "w-full rounded-2xl bg-aqua py-3.5 text-base font-bold text-white shadow-lg shadow-aqua/25 transition",
          "hover:bg-aqua-deep hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
        )}
      >
        {busy ? t("placingOrder") : t("placeOrder")}
      </button>

      {!compact ? (
        <p className="text-center text-sm font-medium text-ink-mute">{t("noCardCod")}</p>
      ) : (
        <p className="text-center text-xs font-medium text-ink-mute">{t("noCardCod")}</p>
      )}
    </form>
  );
}
