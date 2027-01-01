"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

/**
 * Cookie consent for PostHog analytics. Visits are counted without cookies before any choice.
 * Accept turns on cookies and session replay; Reject keeps the cookieless count. Kept short so
 * it does not cover the home page buttons on small phones.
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
      className="fixed bottom-2 left-2 right-2 z-50 mx-auto max-w-md rounded-lg border bg-background p-3 shadow-lg sm:bottom-4 sm:left-4 sm:right-auto sm:mx-0 sm:max-w-xs"
    >
      <p className="text-xs text-muted-foreground">
        Visits are counted without cookies. Accept to also allow cookies and session recording.{" "}
        <Link href={ROUTES.PRIVACY} className="underline underline-offset-2 hover:text-foreground">
          Privacy
        </Link>
      </p>
      <div className="mt-2 flex gap-2">
        <Button size="sm" className="h-8" onClick={() => choose(true)}>
          Accept
        </Button>
        <Button size="sm" variant="outline" className="h-8" onClick={() => choose(false)}>
          Reject
        </Button>
      </div>
    </div>
  );
}
