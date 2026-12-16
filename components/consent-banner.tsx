"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  isAnalyticsConfigured,
  OPEN_ANALYTICS_PREFERENCES_EVENT,
  readAnalyticsConsent,
  setAnalyticsConsent
} from "@/lib/analytics";

export function ConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isAnalyticsConfigured()) return;

    setIsVisible(readAnalyticsConsent() === null);

    function openPreferences() {
      setIsVisible(true);
    }

    window.addEventListener(OPEN_ANALYTICS_PREFERENCES_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_ANALYTICS_PREFERENCES_EVENT, openPreferences);
  }, []);

  if (!isVisible) {
    return null;
  }

  function choose(granted: boolean) {
    setAnalyticsConsent(granted);
    setIsVisible(false);
  }

  return (
    <div className="consent-banner" role="region" aria-label="Analytics preferences">
      <div className="consent-banner-copy">
        <strong>Optional analytics</strong>
        <p>
          We use Google Analytics, loaded through Google Tag Manager, to understand which pages and
          tools are used. It runs only if you accept. Enquiry form details, loan amounts and contact
          details are not sent to analytics.
        </p>
        <Link href="/privacy">Read the privacy policy</Link>
      </div>
      <div className="consent-banner-actions">
        <button type="button" className="button" onClick={() => choose(true)}>
          Accept analytics
        </button>
        <button type="button" className="button-ghost" onClick={() => choose(false)}>
          Decline
        </button>
      </div>
    </div>
  );
}
