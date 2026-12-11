/** Google Analytics 4. Off unless NEXT_PUBLIC_GA_ID is set in the host's settings. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Does nothing if the visitor said no to analytics */
export function trackEvent(name: string, params?: Record<string, string>) {
  window.gtag?.("event", name, params);
}
