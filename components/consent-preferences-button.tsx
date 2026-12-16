"use client";

import { OPEN_ANALYTICS_PREFERENCES_EVENT } from "@/lib/analytics";

export function ConsentPreferencesButton() {
  return (
    <button
      type="button"
      className="consent-preferences-button"
      onClick={() => window.dispatchEvent(new Event(OPEN_ANALYTICS_PREFERENCES_EVENT))}
    >
      Analytics preferences
    </button>
  );
}
