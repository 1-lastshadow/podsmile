"use client";

import { useEffect } from "react";
import { trackViewContent } from "@/lib/tracking";

type Props = {
  name: string;
  sku: string;
  value: number;
  currency?: string;
};

export function TrackViewContent({ name, sku, value, currency = "KWD" }: Props) {
  useEffect(() => {
    trackViewContent({
      content_name: name,
      content_ids: [sku],
      value,
      currency,
    });
  }, [name, sku, value, currency]);

  return null;
}
