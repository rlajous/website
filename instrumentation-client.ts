import posthog from "posthog-js";
import { isAutomatedBrowser } from "@/lib/isAutomatedBrowser";

/**
 * Analytics, started once in the browser before hydration (Next.js instrumentation-client).
 * Automated browsers and opted-out devices load neither tool. Add ?notrack=1 to the URL to
 * opt a device out, ?notrack=0 to opt back in.
 *
 * PostHog runs without cookies, stored identifiers or session recording until the visitor
 * accepts: `opt_out_capturing_by_default` with `cookieless_mode: "on_reject"` makes it count
 * visitors who ignore the banner the same way as those who reject. This needs "Cookieless
 * tracking" enabled in the PostHog project, otherwise those events are discarded.
 * The key is a public ingestion key. cross_subdomain_cookie links the visit to the demo subdomains.
 */
const KEY = "phc_m3KRHKWRkQNXSFiRnjXWq8fujZ9KqVYyA5tshA2FKiSn";

/** Adds the Umami script, which is cookieless and only records on the production domains. */
function loadUmami() {
  const script = document.createElement("script");
  script.defer = true;
  script.src = "https://cloud.umami.is/script.js";
  script.setAttribute("data-website-id", "713a1de9-3ad6-4aaf-a155-be6023b95c4f");
  script.setAttribute("data-domains", "navarrolajous.com,www.navarrolajous.com");
  document.head.appendChild(script);
}

/** Reads and applies the `?notrack=` opt-out. Browsers that block storage can only use the URL. */
function isOptedOutDevice(): boolean {
  const q = /[?&]notrack=(\d)/.exec(window.location.search);
  try {
    if (q) window.localStorage.setItem("ph_notrack", q[1]);
    return window.localStorage.getItem("ph_notrack") === "1";
  } catch {
    return q?.[1] === "1";
  }
}

if (typeof window !== "undefined") {
  const optedOut = isOptedOutDevice();
  const isLocal = /^(localhost|127\.|0\.0\.0\.0)/.test(window.location.hostname);

  if (!optedOut && !isAutomatedBrowser()) {
    loadUmami();

    if (!isLocal) {
      posthog.init(KEY, {
        api_host: "https://us.i.posthog.com",
        defaults: "2025-05-24",
        person_profiles: "identified_only",
        cookieless_mode: "on_reject",
        opt_out_capturing_by_default: true,
        cross_subdomain_cookie: true,
        capture_pageview: "history_change",
        capture_pageleave: true,
        capture_heatmaps: true,
        capture_dead_clicks: true,
        session_recording: { maskAllInputs: true },
      });
    }
  }
}
