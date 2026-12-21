"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { CookieConsent } from "@/components/arc-blocks/components/cookie-consent/cookie-consent";
import "@/lib/arc-foundation.css";

export interface ArcCookieConsentProps {
  /** Extra classes on the root. */
  className?: string;
}

/** A consent bar that opens preferences. */
export function ArcCookieConsent({ className }: ArcCookieConsentProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <CookieConsent />
    </div>
  );
}
