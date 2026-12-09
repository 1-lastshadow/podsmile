"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createOrder, type Product } from "@/lib/api";
import { kuwaitGovernorates, market } from "@/lib/config";
import { normalizePhoneInput, phoneLooksPlausible } from "@/lib/phone";
import {
  readUtm,
  trackInitiateCheckout,
  trackPurchase,
} from "@/lib/tracking";
import { cn, formatKwd } from "@/lib/utils";

const fieldClass = cn(
  "w-full rounded-[0.9rem] border border-ink/10 bg-white/85 px-3.5 py-3 outline-none",
  "focus:border-aqua/60 focus:ring-4 focus:ring-aqua-bright/20"
);

type Props = {
  product: Product;
};

export function CheckoutForm({ product }: Props) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phone, setPhone] = useState("");

  const unit = Number(product.price_kwd);
  const total = useMemo(() => unit * quantity, [unit, quantity]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!phoneLooksPlausible(phone)) {
      setError(`Enter a valid mobile (${market.phoneHint})`);
      return;
    }

    const form = new FormData(e.currentTarget);
    const payload = {
      customer_name: String(form.get("customer_name") || "").trim(),
      phone,
      governorate: String(form.get("governorate") || ""),
      area: String(form.get("area") || "").trim(),
      address_line: String(form.get("address_line") || "").trim(),
      notes: String(form.get("notes") || "").trim() || undefined,
      product_sku: product.sku,
      quantity,
      landing_path:
        typeof window !== "undefined" ? window.location.pathname : "/",
      ...readUtm(),
    };

    trackInitiateCheckout({
      content_ids: [product.sku],
      value: total,
      currency: "KWD",
      quantity,
    });

    setBusy(true);
    try {
      const order = await createOrder(payload);
      trackPurchase({
        content_ids: [product.sku],
        value: Number(order.total_kwd),
        currency: order.currency,
        order_id: order.public_code,
      });
      router.push(`/thank-you?code=${encodeURIComponent(order.public_code)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place order");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-ink/10 pb-4">
        <div>
          <p className="font-display text-2xl text-ink">{product.name}</p>
          <p className="mt-1 text-sm text-ink-mute">{product.tagline}</p>
        </div>
        <p className="text-right font-semibold text-aqua-deep">{formatKwd(unit)}</p>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-ink-soft">Full name</span>
        <input
          name="customer_name"
          required
          minLength={2}
          className={fieldClass}
          placeholder="Your name"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-ink-soft">Mobile phone</span>
        <input
          value={phone}
          onChange={(e) => setPhone(normalizePhoneInput(e.target.value))}
          required
          inputMode="tel"
          className={fieldClass}
          placeholder="+965…"
        />
        <span className="text-xs text-ink-mute">{market.phoneHint}</span>
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-ink-soft">Governorate</span>
          <select name="governorate" required className={fieldClass} defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {kuwaitGovernorates.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-ink-soft">Area</span>
          <input
            name="area"
            required
            minLength={2}
            className={fieldClass}
            placeholder="Area"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-ink-soft">Address</span>
        <input
          name="address_line"
          required
          minLength={5}
          className={fieldClass}
          placeholder="Block, street, building, floor"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-ink-soft">Notes (optional)</span>
        <textarea
          name="notes"
          rows={3}
          className={cn(fieldClass, "resize-y")}
          placeholder="Gate code, timing…"
        />
      </label>

      <label className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-ink-soft">Quantity</span>
        <input
          type="number"
          min={1}
          max={10}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value) || 1)}
          className={cn(fieldClass, "w-24 text-center")}
        />
      </label>

      <div className="rounded-2xl bg-foam-deep/80 px-4 py-3 text-sm text-ink-soft">
        <p>{market.shippingNote}</p>
        <p className="mt-1 font-medium text-ink">{market.paymentNote}</p>
        <p className="mt-3 flex items-center justify-between text-base">
          <span>Total due on delivery</span>
          <span className="font-semibold text-aqua-deep">{formatKwd(total)}</span>
        </p>
      </div>

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-2xl bg-aqua px-5 py-3.5 text-base font-semibold text-white transition hover:bg-aqua-deep disabled:opacity-60"
      >
        {busy ? "Placing order…" : "Place COD order"}
      </button>
    </form>
  );
}
