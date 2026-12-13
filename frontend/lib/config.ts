export const brand = process.env.NEXT_PUBLIC_BRAND || "Podsmile";
export const domain = process.env.NEXT_PUBLIC_DOMAIN || "mypodsmile.com";
export const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const market = {
  code: "AE",
  currency: "AED",
  shippingNote: "Free delivery across the UAE · 1–3 business days",
  paymentNote: "Cash on delivery (COD)",
  phoneHint: "UAE +971 · also KW +965 / SA +966",
  guarantee: "Easy returns support · COD on delivery",
} as const;

export const heroSku = "ULTRA-POD-KIT";

/** UAE emirates (checkout “governorate” field) */
export const emirates = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
] as const;
