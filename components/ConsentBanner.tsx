"use client";

import { useEffect, useState } from "react";
import posthog from "posthog-js";
import { Button } from "@/components/ui/button";

/**
 * Cookie consent for PostHog analytics. Accept turns on cookies and session replay.
 * Reject keeps counting visits without cookies or replays (PostHog `cookieless_mode: "on_reject"`).
 * The choice is stored by PostHog itself and shared with the demo subdomains.
 * Hidden when analytics are not running (localhost, ?notrack=1) or the choice was already made.
 */
export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!posthog.__loaded) return;
    // Wait a moment so the banner does not compete with first paint.
    const t = setTimeout(() => {
      if (posthog.get_explicit_consent_status() === "pending") setVisible(true);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  const choose = (accept: boolean) => {
    if (accept) posthog.opt_in_capturing();
    else posthog.opt_out_capturing();
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Analytics consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-lg border bg-background p-4 shadow-lg sm:left-4 sm:right-auto sm:mx-0"
    >
      <p className="text-sm text-muted-foreground">
        I use PostHog to see how people use this site and its demos: pages, clicks and session
        recordings. Accepting lets it use cookies and record sessions. Rejecting still counts the
        visit, without cookies or recordings.
      </p>
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={() => choose(true)}>
          Accept
        </Button>
        <Button size="sm" variant="outline" onClick={() => choose(false)}>
          Reject
        </Button>
      </div>
    </div>
  );
}
