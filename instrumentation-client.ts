import posthog from "posthog-js";

/**
 * PostHog: anonymous visit analytics (pageviews, clicks, scroll, heatmaps, replays).
 * Runs once in the browser before hydration (Next.js instrumentation-client).
 * The key is a public ingestion key. Add ?notrack=1 to the URL to opt a device out,
 * ?notrack=0 to opt back in. cross_subdomain_cookie links the visit to the demo subdomains.
 */
const KEY = "phc_m3KRHKWRkQNXSFiRnjXWq8fujZ9KqVYyA5tshA2FKiSn";

if (typeof window !== "undefined") {
  const q = /[?&]notrack=(\d)/.exec(window.location.search);
  if (q) window.localStorage.setItem("ph_notrack", q[1]);
  const optedOut = window.localStorage.getItem("ph_notrack") === "1";
  const isLocal = /^(localhost|127\.|0\.0\.0\.0)/.test(window.location.hostname);

  if (!optedOut && !isLocal) {
    posthog.init(KEY, {
      api_host: "https://us.i.posthog.com",
      defaults: "2025-05-24",
      person_profiles: "identified_only",
      cookieless_mode: "on_reject",
      cross_subdomain_cookie: true,
      capture_pageview: "history_change",
      capture_pageleave: true,
      capture_heatmaps: true,
      capture_dead_clicks: true,
      session_recording: { maskAllInputs: true },
    });
  }
}
