"use client";

import { useEffect, useState } from "react";
import { adminListOrders, adminUpdateOrder, type Order } from "@/lib/api";
import { brand } from "@/lib/config";
import { formatAed } from "@/lib/utils";

const STATUSES = [
  "new",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
] as const;

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("admin_key");
    if (saved) setKey(saved);
  }, []);

  async function load(adminKey = key) {
    if (!adminKey) {
      setError("Enter admin API key");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const rows = await adminListOrders(adminKey);
      sessionStorage.setItem("admin_key", adminKey);
      setOrders(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  async function onStatus(code: string, status: string) {
    try {
      await adminUpdateOrder(key, code, status);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    }
  }

  return (
    <main className="mx-auto min-h-[100svh] max-w-5xl px-5 py-10 md:px-8">
      <h1 className="font-display text-3xl text-ink">{brand} admin</h1>
      <p className="mt-2 text-sm text-ink-mute">
        Uses header <code>X-Admin-Key</code>. Key stays in this browser session only.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="ADMIN_API_KEY"
          className="min-w-[240px] flex-1 rounded-xl border border-ink/10 bg-white/80 px-3 py-2"
        />
        <button
          type="button"
          onClick={() => load()}
          className="rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-foam"
        >
          {loading ? "Loading…" : "Load orders"}
        </button>
      </div>

      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

      <div className="mt-8 space-y-4">
        {orders.map((o) => (
          <article
            key={o.id}
            className="rounded-2xl border border-ink/10 bg-white/70 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">
                  {o.public_code}{" "}
                  {o.review_flag ? (
                    <span className="text-xs font-medium text-amber-700">
                      · {o.review_flag}
                    </span>
                  ) : null}
                </p>
                <p className="text-sm text-ink-soft">
                  {o.customer_name} · {o.phone_e164} ({o.phone_region})
                </p>
                <p className="text-sm text-ink-mute">
                  {o.governorate}, {o.area} — {o.address_line}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {o.product_name} × {o.quantity} · {formatAed(o.total_amount)}
                </p>
              </div>
              <select
                value={o.status}
                onChange={(e) => onStatus(o.public_code, e.target.value)}
                className="rounded-lg border border-ink/15 bg-white px-2 py-1.5 text-sm"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </article>
        ))}
        {!loading && orders.length === 0 ? (
          <p className="text-sm text-ink-mute">No orders loaded yet.</p>
        ) : null}
      </div>
    </main>
  );
}
