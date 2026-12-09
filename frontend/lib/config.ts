export const brand = process.env.NEXT_PUBLIC_BRAND || "{{BRAND}}";
export const domain = process.env.NEXT_PUBLIC_DOMAIN || "{{DOMAIN}}";
export const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const market = {
  code: "KW",
  currency: "KWD",
  shippingNote: "Free delivery across Kuwait · 1–3 business days",
  paymentNote: "Cash on delivery (COD)",
  phoneHint: "KW +965 · AE +971 · SA +966",
} as const;

export const heroSku = "ULTRA-POD-KIT";

export const kuwaitGovernorates = [
  "Capital",
  "Hawalli",
  "Farwaniya",
  "Ahmadi",
  "Jahra",
  "Mubarak Al-Kabeer",
] as const;
