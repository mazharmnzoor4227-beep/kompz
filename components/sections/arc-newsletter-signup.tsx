"use client";
/* Preview wiring for Arc UI (uiarc.dev), MIT licence. The section itself is the exact Arc source. */
import { NewsletterSignup } from "@/components/arc-blocks/blocks/newsletter-signup/newsletter-signup";
import "@/lib/arc-foundation.css";

export interface ArcNewsletterSignupProps {
  /** Extra classes on the root. */
  className?: string;
}

/** An email signup framed by past issues. */
export function ArcNewsletterSignup({ className }: ArcNewsletterSignupProps) {
  return (
    <div className={className ? `arc-scope ${className}` : "arc-scope"}>
      <NewsletterSignup />
    </div>
  );
}
