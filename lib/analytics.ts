/**
 * Client-side analytics helpers.
 *
 * Google Tag Manager is the loader: it is injected only after the visitor
 * accepts through the consent banner, and the container forwards the events to
 * its configured Google Analytics 4 tag. No event is sent before consent.
 *
 * The container ID is public by design. NEXT_PUBLIC_GTM_CONTAINER_ID can
 * override the default container when a different environment is needed.
 */

export const ANALYTICS_CONSENT_EVENT = "pronto:analytics-consent";
export const OPEN_ANALYTICS_PREFERENCES_EVENT = "pronto:open-analytics-preferences";

const ANALYTICS_CONSENT_KEY = "pronto-analytics-consent";
const GRANTED = "granted";
const DENIED = "denied";
const DEFAULT_GTM_CONTAINER_ID = "GTM-MNB5TM5F";

const containerId =
  process.env.NEXT_PUBLIC_GTM_CONTAINER_ID?.trim() || DEFAULT_GTM_CONTAINER_ID;

export type AnalyticsEventName =
  | "page_view"
  | "view_product"
  | "calculator_start"
  | "calculator_complete"
  | "click_apply"
  | "click_whatsapp"
  | "form_start"
  | "form_submit"
  | "lead_success";

export type AnalyticsProductContext = {
  product_id?: string;
  product_name?: string;
};

export type AnalyticsEventParams = {
  placement?: string;
  form?: string;
  product_id?: string;
  product_name?: string;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

let consentGranted = false;
let scriptLoaded = false;

function loadGoogleTagManager() {
  if (!containerId || typeof window === "undefined" || scriptLoaded) return;

  window.dataLayer = window.dataLayer ?? [];

  const alreadyStarted = window.dataLayer.some(
    (entry) => entry["gtm.start"] !== undefined
  );

  if (!alreadyStarted) {
    window.dataLayer.push({
      "gtm.start": Date.now(),
      event: "gtm.js"
    });
  }

  if (document.querySelector(`script[data-gtm-id="${containerId}"]`)) {
    scriptLoaded = true;
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
  script.setAttribute("data-gtm-id", containerId);
  document.head.appendChild(script);
  scriptLoaded = true;
}

function getDeviceClass() {
  const width = window.innerWidth;
  if (width < 640) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

export function isAnalyticsConfigured() {
  return containerId.length > 0;
}

export function readAnalyticsConsent() {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (value === GRANTED) return true;
    if (value === DENIED) return false;
    return null;
  } catch {
    return null;
  }
}

export function applyAnalyticsConsent(granted: boolean) {
  consentGranted = granted;
  if (granted) {
    loadGoogleTagManager();
  }
}

export function setAnalyticsConsent(granted: boolean) {
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, granted ? GRANTED : DENIED);
  } catch {
    // Storage can be unavailable in private browsing; the in-memory choice
    // still applies for the current page view.
  }

  applyAnalyticsConsent(granted);
  window.dispatchEvent(
    new CustomEvent<{ granted: boolean }>(ANALYTICS_CONSENT_EVENT, { detail: { granted } })
  );
}

export function initAnalytics() {
  applyAnalyticsConsent(readAnalyticsConsent() === true);
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}) {
  if (!consentGranted || !containerId || typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: name,
    ...params,
    page_path: window.location.pathname,
    device_class: getDeviceClass()
  });
}
