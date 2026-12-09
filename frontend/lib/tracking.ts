/**
 * Client pixel helpers. IDs come only from env — never hardcode brand pixels.
 * Empty IDs = no-op (safe for staging).
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (...args: unknown[]) => void; page: () => void };
  }
}

export function hasMetaPixel(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID);
}

export function hasTikTokPixel(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID);
}

export function trackPageView() {
  if (typeof window === "undefined") return;
  if (hasMetaPixel() && window.fbq) window.fbq("track", "PageView");
  if (hasTikTokPixel() && window.ttq) window.ttq.page();
}

export function trackViewContent(params: {
  content_name: string;
  content_ids: string[];
  value: number;
  currency: string;
}) {
  if (typeof window === "undefined") return;
  if (hasMetaPixel() && window.fbq) {
    window.fbq("track", "ViewContent", {
      content_name: params.content_name,
      content_ids: params.content_ids,
      content_type: "product",
      value: params.value,
      currency: params.currency,
    });
  }
  if (hasTikTokPixel() && window.ttq) {
    window.ttq.track("ViewContent", {
      content_name: params.content_name,
      content_id: params.content_ids[0],
      value: params.value,
      currency: params.currency,
    });
  }
}

export function trackInitiateCheckout(params: {
  content_ids: string[];
  value: number;
  currency: string;
  quantity: number;
}) {
  if (typeof window === "undefined") return;
  if (hasMetaPixel() && window.fbq) {
    window.fbq("track", "InitiateCheckout", {
      content_ids: params.content_ids,
      value: params.value,
      currency: params.currency,
      num_items: params.quantity,
    });
  }
  if (hasTikTokPixel() && window.ttq) {
    window.ttq.track("InitiateCheckout", {
      content_id: params.content_ids[0],
      value: params.value,
      currency: params.currency,
      quantity: params.quantity,
    });
  }
}

export function trackPurchase(params: {
  content_ids: string[];
  value: number;
  currency: string;
  order_id: string;
}) {
  if (typeof window === "undefined") return;
  if (hasMetaPixel() && window.fbq) {
    window.fbq("track", "Purchase", {
      content_ids: params.content_ids,
      value: params.value,
      currency: params.currency,
      order_id: params.order_id,
    });
  }
  if (hasTikTokPixel() && window.ttq) {
    window.ttq.track("CompletePayment", {
      content_id: params.content_ids[0],
      value: params.value,
      currency: params.currency,
    });
  }
}

export function readUtm(): {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
} {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  return {
    utm_source: q.get("utm_source") || undefined,
    utm_medium: q.get("utm_medium") || undefined,
    utm_campaign: q.get("utm_campaign") || undefined,
  };
}
