declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export interface AnalyticsEvent {
  event: string;
  category?: string;
  action?: string;
  label?: string;
  value?: number;
  [key: string]: unknown;
}

export const initGTM = (gtmId: string) => {
  if (typeof window === "undefined" || !gtmId) return;

  window.dataLayer = window.dataLayer || [];

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  document.head.appendChild(script);

  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });
};

export const initGA4 = (measurementId: string) => {
  if (typeof window === "undefined" || !measurementId) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    send_page_view: false,
  });
};

export const trackPageView = (path: string, title: string) => {
  if (typeof window === "undefined") return;

  window.dataLayer?.push({
    event: "page_view",
    page_path: path,
    page_title: title,
  });

  window.gtag?.("event", "page_view", {
    page_path: path,
    page_title: title,
  });
};

export const trackEvent = (event: AnalyticsEvent) => {
  if (typeof window === "undefined") return;

  window.dataLayer?.push(event);

  window.gtag?.("event", event.event, {
    event_category: event.category,
    event_label: event.label,
    value: event.value,
    ...event,
  });
};

export const trackSearch = (searchTerm: string, resultCount?: number) => {
  trackEvent({
    event: "search",
    category: "tracking",
    action: "search",
    label: searchTerm,
    search_term: searchTerm,
    results_count: resultCount,
  });
};

export const trackTrackingLookup = (trackingNumber: string, found: boolean) => {
  trackEvent({
    event: "tracking_lookup",
    category: "tracking",
    action: found ? "found" : "not_found",
    label: trackingNumber,
    tracking_number: trackingNumber,
    tracking_found: found,
  });
};

export const trackCTAClick = (ctaName: string, destination?: string) => {
  trackEvent({
    event: "cta_click",
    category: "engagement",
    action: "click",
    label: ctaName,
    cta_name: ctaName,
    cta_destination: destination,
  });
};

export const trackPhoneClick = (phoneNumber: string) => {
  trackEvent({
    event: "phone_click",
    category: "contact",
    action: "call",
    label: phoneNumber,
    phone_number: phoneNumber,
  });
};

export const trackLanguageChange = (fromLocale: string, toLocale: string) => {
  trackEvent({
    event: "language_change",
    category: "settings",
    action: "change_language",
    label: `${fromLocale} -> ${toLocale}`,
    from_locale: fromLocale,
    to_locale: toLocale,
  });
};

export const trackFormStart = (formName: string) => {
  trackEvent({
    event: "form_start",
    category: "forms",
    action: "start",
    label: formName,
    form_name: formName,
  });
};

export const trackFormSubmit = (formName: string, success: boolean) => {
  trackEvent({
    event: success ? "form_submit_success" : "form_submit_error",
    category: "forms",
    action: success ? "submit_success" : "submit_error",
    label: formName,
    form_name: formName,
  });
};

export const trackScrollDepth = (depth: number) => {
  trackEvent({
    event: "scroll_depth",
    category: "engagement",
    action: "scroll",
    label: `${depth}%`,
    scroll_depth: depth,
  });
};

export const trackTimeOnPage = (seconds: number) => {
  trackEvent({
    event: "time_on_page",
    category: "engagement",
    action: "time",
    value: seconds,
    time_seconds: seconds,
  });
};

export const useScrollTracking = () => {
  if (typeof window === "undefined") return;

  const milestones = [25, 50, 75, 90, 100];
  const tracked = new Set<number>();

  const handleScroll = () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;

    milestones.forEach((milestone) => {
      if (scrolled >= milestone && !tracked.has(milestone)) {
        tracked.add(milestone);
        trackScrollDepth(milestone);
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
};
