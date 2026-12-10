import { apiUrl } from "@/lib/config";

export type Product = {
  sku: string;
  name: string;
  tagline: string;
  description: string;
  price_aed: string;
  compare_at_aed: string | null;
  includes: string[];
  shipping_note: string;
  currency: string;
  in_stock: boolean;
};

export type OrderCreatePayload = {
  customer_name: string;
  phone: string;
  governorate: string;
  area: string;
  address_line: string;
  notes?: string;
  product_sku: string;
  quantity: number;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  landing_path?: string;
};

export type OrderCreated = {
  public_code: string;
  total_amount: string;
  currency: string;
  payment_method: string;
  status: string;
  review_flag?: string | null;
};

export type Order = {
  id: string;
  public_code: string;
  customer_name: string;
  phone_e164: string;
  phone_region: string;
  governorate: string;
  area: string;
  address_line: string;
  notes: string | null;
  product_sku: string;
  product_name: string;
  quantity: number;
  unit_price: string;
  shipping_fee: string;
  total_amount: string;
  currency: string;
  payment_method: string;
  status: string;
  admin_notes: string | null;
  review_flag: string | null;
  created_at: string;
};

async function parseError(res: Response): Promise<string> {
  try {
    const data = await res.json();
    if (typeof data.detail === "string") return data.detail;
    if (Array.isArray(data.detail)) {
      return data.detail
        .map((d: { msg?: string }) => d.msg || "Invalid")
        .join(", ");
    }
    return "Request failed";
  } catch {
    return `Request failed (${res.status})`;
  }
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${apiUrl}/catalog/products`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function fetchProduct(sku: string): Promise<Product> {
  const res = await fetch(`${apiUrl}/catalog/products/${sku}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function createOrder(
  payload: OrderCreatePayload
): Promise<OrderCreated> {
  const res = await fetch(`${apiUrl}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function adminListOrders(adminKey: string): Promise<Order[]> {
  const res = await fetch(`${apiUrl}/admin/orders?limit=100`, {
    headers: { "X-Admin-Key": adminKey },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function adminUpdateOrder(
  adminKey: string,
  publicCode: string,
  status: string,
  admin_notes?: string
): Promise<Order> {
  const res = await fetch(`${apiUrl}/admin/orders/${publicCode}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "X-Admin-Key": adminKey,
    },
    body: JSON.stringify({ status, admin_notes }),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}
