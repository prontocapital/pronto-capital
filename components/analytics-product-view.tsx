"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = {
  productId: string;
  productName: string;
};

export function AnalyticsProductView({ productId, productName }: Props) {
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    const key = `${productId}:${productName}`;
    if (lastTrackedRef.current === key) return;

    lastTrackedRef.current = key;
    trackEvent("view_product", { product_id: productId, product_name: productName });
  }, [productId, productName]);

  return null;
}
