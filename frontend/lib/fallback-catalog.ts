import type { Product } from "@/lib/api";
import { market } from "@/lib/config";

export const fallbackHeroProduct: Product = {
  sku: "ULTRA-POD-KIT",
  name: "Ultrasonic Cleaner Pod Kit",
  tagline: "Deep-clean retainers, aligners, and night guards in minutes.",
  description:
    "Compact ultrasonic cleaning pod with a starter pack of cleaning tablets.",
  price_kwd: "14.900",
  compare_at_kwd: "19.900",
  includes: [
    "1× ultrasonic cleaner pod",
    "30× cleaning tablets (starter)",
    "USB charging cable",
    "Quick-start guide",
  ],
  shipping_note: market.shippingNote,
  currency: "KWD",
  in_stock: true,
};
