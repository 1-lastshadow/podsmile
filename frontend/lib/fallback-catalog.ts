import type { Product } from "@/lib/api";
import { market } from "@/lib/config";

export const fallbackHeroProduct: Product = {
  sku: "ULTRA-POD-KIT",
  name: "Podsmile Ultrasonic Pod Kit",
  tagline:
    "Clinical-grade clean for aligners, retainers, and night guards — made for Dubai routines.",
  description:
    "Compact 42,000 Hz ultrasonic cleaner with stainless tank and starter cleaning tablets.",
  price_aed: "249.00",
  compare_at_aed: "349.00",
  includes: [
    "1× Podsmile ultrasonic cleaner pod",
    "30× cleaning tablets (starter)",
    "USB power cable",
    "Quick-start guide (EN)",
  ],
  shipping_note: market.shippingNote,
  currency: "AED",
  in_stock: true,
};
