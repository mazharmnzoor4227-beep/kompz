"use client";
import { ArcCookieConsent } from "@/components/sections/arc-cookie-consent";
export function ArcCookieConsentPreview() {
  return (
    <div className="relative h-[340px] w-full overflow-hidden [transform:translateZ(0)]">
      <ArcCookieConsent />
    </div>
  );
}
