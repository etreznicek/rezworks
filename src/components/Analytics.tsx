"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { GA_ID } from "@/lib/analytics";

const KEY = "analytics-consent";

/** Loads GA4 only in production, and only after the visitor says yes */
export default function Analytics() {
  const [consent, setConsent] = useState<string | null>("unknown");

  useEffect(() => {
    try {
      setConsent(localStorage.getItem(KEY));
    } catch {
      setConsent("no"); // storage blocked: don't track, don't ask
    }
  }, []);

  if (!GA_ID || process.env.NODE_ENV !== "production") return null;

  function choose(value: "yes" | "no") {
    setConsent(value);
    try {
      localStorage.setItem(KEY, value);
    } catch {}
  }

  if (consent === "yes") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <Script id="ga4">
          {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",${JSON.stringify(GA_ID)});`}
        </Script>
      </>
    );
  }

  if (consent !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-4 bottom-4 z-50 rounded-2xl bg-white p-5 shadow-lg sm:left-auto sm:max-w-sm"
    >
      <p className="text-sm leading-relaxed text-charcoal">
        Okay to use Google Analytics cookies? They show me which projects
        people actually look at.
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choose("yes")}
          className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest-light"
        >
          Sure
        </button>
        <button
          type="button"
          onClick={() => choose("no")}
          className="rounded-full border-2 border-charcoal/20 px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-charcoal/5"
        >
          No thanks
        </button>
      </div>
    </div>
  );
}
