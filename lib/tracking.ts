"use client";

export type TrackingEventName =
  | "click_to_call"
  | "click_sms"
  | "click_whatsapp"
  | "click_email"
  | "click_google_reviews"
  | "quote_wizard_step"
  | "quote_wizard_submit"
  | "contact_form_submit";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: TrackingEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    page_path: window.location.pathname,
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
