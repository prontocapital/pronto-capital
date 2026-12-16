"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  ANALYTICS_CONSENT_EVENT,
  applyAnalyticsConsent,
  initAnalytics,
  trackEvent,
  type AnalyticsEventName
} from "@/lib/analytics";

const DATA_ATTRIBUTE_EVENTS: AnalyticsEventName[] = ["click_whatsapp"];

export function AnalyticsProvider() {
  const pathname = usePathname();
  const lastPathRef = useRef(pathname);

  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    trackEvent("page_view");
  }, [pathname]);

  useEffect(() => {
    initAnalytics();

    function onConsentChange(event: Event) {
      const detail = (event as CustomEvent<{ granted: boolean }>).detail;
      applyAnalyticsConsent(detail.granted === true);
    }

    function onDocumentClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const tracked = target.closest<HTMLElement>("[data-analytics-event]");
      if (!tracked) return;

      const name = tracked.dataset.analyticsEvent as AnalyticsEventName | undefined;
      if (!name || !DATA_ATTRIBUTE_EVENTS.includes(name)) return;

      trackEvent(name, { placement: tracked.dataset.analyticsPlacement ?? "link" });
    }

    window.addEventListener(ANALYTICS_CONSENT_EVENT, onConsentChange);
    document.addEventListener("click", onDocumentClick);

    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, onConsentChange);
      document.removeEventListener("click", onDocumentClick);
    };
  }, []);

  return null;
}
